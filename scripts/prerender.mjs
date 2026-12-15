/**
 * Pre-renderiza la aplicación a HTML estático.
 *
 * Se ejecuta después de `vite build`: monta la app en Node con
 * `renderToString` y escribe el resultado dentro de `#root` en
 * `dist/index.html`. Así los buscadores —y cualquier bot que no ejecute
 * JavaScript— reciben el texto real (títulos, servicios, preguntas
 * frecuentes) en vez de un contenedor vacío.
 *
 * El cliente sigue usando `createRoot`, que reemplaza ese HTML al cargar:
 * no hay hidratación, así que no puede haber desajustes de marcado.
 *
 * Si algo falla, avisa y termina con código 0: el sitio sigue funcionando
 * como SPA, solo sin el HTML pre-renderizado.
 */
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const indexPath = resolve(process.cwd(), 'dist/index.html')
const rootMarker = '<div id="root"></div>'

let server

try {
  server = await createServer({
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
    logLevel: 'warn',
  })

  const { default: App } = await server.ssrLoadModule('/src/App.tsx')
  const markup = renderToString(createElement(App))

  const html = await readFile(indexPath, 'utf8')
  if (!html.includes(rootMarker)) {
    throw new Error(`no se encontró ${rootMarker} en dist/index.html`)
  }

  const output = html.replace(rootMarker, `<div id="root">${markup}</div>`)
  await writeFile(indexPath, output, 'utf8')

  const kb = (markup.length / 1024).toFixed(1)
  console.log(`[prerender] OK: ${kb} KB de HTML estático dentro de #root`)
} catch (error) {
  const message = error instanceof Error ? error.message : String(error)
  console.warn(`[prerender] se omitió el pre-renderizado: ${message}`)
} finally {
  await server?.close()
}
