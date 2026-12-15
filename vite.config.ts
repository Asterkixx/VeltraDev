import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { FAQS } from './src/lib/faq'

/**
 * En `vite dev` no existen las Cloudflare Pages Functions, así que
 * /api/contact respondería 404. Este middleware la simula para poder
 * probar el formulario en local: imprime el payload y responde ok.
 */
function devContactApi(): Plugin {
  return {
    name: 'dev-contact-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/contact', (req, res, next) => {
        if (req.method !== 'POST') {
          next()
          return
        }

        let raw = ''
        req.on('data', (chunk: string) => {
          raw += chunk
        })
        req.on('end', () => {
          try {
            console.log('[dev] /api/contact →', JSON.parse(raw))
          } catch {
            console.log('[dev] /api/contact → payload inválido:', raw)
          }
          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: true, dev: true }))
        })
      })
    },
  }
}

/** Reemplaza __SITE_URL__ en index.html por el dominio configurado. */
function injectSiteUrl(siteUrl: string): Plugin {
  return {
    name: 'inject-site-url',
    transformIndexHtml(html) {
      return html.replaceAll('__SITE_URL__', siteUrl)
    },
  }
}

/** Inyecta el JSON-LD de FAQPage con las mismas preguntas que se ven en el sitio. */
function faqJsonLd(): Plugin {
  const data = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }).replace(/</g, '\\u003c')

  return {
    name: 'faq-jsonld',
    transformIndexHtml(html) {
      return html.replace(
        '</head>',
        `    <script type="application/ld+json">${data}</script>\n  </head>`,
      )
    },
  }
}

/** Genera robots.txt y sitemap.xml a partir del mismo dominio. */
function seoFiles(siteUrl: string): Plugin {
  return {
    name: 'seo-files',
    apply: 'build',
    generateBundle() {
      const lastmod = new Date().toISOString().slice(0, 10)

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          `  <url><loc>${siteUrl}/</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>`,
          `  <url><loc>${siteUrl}/privacidad.html</loc><lastmod>${lastmod}</lastmod><changefreq>yearly</changefreq><priority>0.3</priority></url>`,
          '</urlset>',
          '',
        ].join('\n'),
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const siteUrl = (env.VITE_SITE_URL || 'https://veltradev.com').replace(/\/+$/, '')

  return {
    plugins: [react(), devContactApi(), injectSiteUrl(siteUrl), faqJsonLd(), seoFiles(siteUrl)],
  }
})
