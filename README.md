# Veltra Dev — Sitio web

Landing de una sola página para **Veltra Dev**: diagnóstico de procesos,
digitalización y software a medida. El eje del sitio es que hay dos servicios
que se complementan — la consultoría encuentra el problema, el desarrollo lo
resuelve.

Stack: **React 18 + Vite 5 + TypeScript + Tailwind CSS 3**

---

## Comandos

```bash
npm install        # instalar dependencias
npm run dev        # desarrollo en http://localhost:5173
npm run typecheck  # solo verificación de tipos
npm run build      # build de producción en dist/
npm run preview    # servir el build localmente
```

Generar assets (logo, favicons, imagen Open Graph):

```bash
npm run assets
```

---

## Estructura

```
veltra-dev/
├── functions/
│   └── api/contact.ts        Cloudflare Pages Function del formulario
├── public/
│   ├── _headers              cabeceras de seguridad y caché
│   ├── 404.html
│   ├── privacidad.html
│   ├── og-image.png          1200x630
│   ├── logo-512.png          512x512 (JSON-LD)
│   ├── favicon-32.png
│   └── apple-touch-icon.png
├── scripts/
│   ├── generate-assets.ps1   genera logo, favicons y og-image
│   └── prerender.mjs         deja el HTML estático dentro de #root al compilar
├── src/
│   ├── components/
│   │   ├── Navbar.tsx        nav fijo + menú móvil + toggle de tema
│   │   ├── Hero.tsx
│   │   ├── Stats.tsx
│   │   ├── Services.tsx      dos grupos: consultoría / software
│   │   ├── Areas.tsx         áreas de trabajo (sectores, sin casos)
│   │   ├── Process.tsx
│   │   ├── Diagnostico.tsx   oferta de entrada (30 min sin costo)
│   │   ├── Faq.tsx           preguntas frecuentes en acordeón
│   │   ├── Collab.tsx        sección de colaboradores (#colabora)
│   │   ├── Contact.tsx       formulario validado
│   │   ├── Turnstile.tsx     anti-spam opcional
│   │   └── Footer.tsx
│   ├── hooks/useTheme.ts
│   ├── lib/
│   │   ├── contact.ts        validación compartida cliente/servidor
│   │   └── site.ts           teléfono, email, ciudad, agenda, dominio
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html                metadatos, Open Graph, JSON-LD
├── vite.config.ts            inyecta el dominio y genera robots/sitemap
└── wrangler.toml
```

---

## Variables de entorno

Copiar `.env.example` a `.env` para desarrollo.

| Variable | Dónde | Para qué |
|---|---|---|
| `VITE_SITE_URL` | cliente | Dominio público. Alimenta canonical, OG, JSON-LD, `robots.txt` y `sitemap.xml` |
| `VITE_TURNSTILE_SITE_KEY` | cliente | Site key de Turnstile. Vacío = sin widget |
| `VITE_AGENDA_URL` | cliente | Link de agenda (Cal.com/Calendly). Vacío = CTA por WhatsApp |
| `RESEND_API_KEY` | servidor | Clave de Resend para enviar los correos |
| `CONTACT_TO` | servidor | Correo que recibe los mensajes |
| `CONTACT_FROM` | servidor | Remitente verificado en Resend |
| `TURNSTILE_SECRET` | servidor | Secret de Turnstile. Vacío = no exige verificación |

> Las variables con prefijo `VITE_` se incluyen en el bundle del navegador.
> Las demás **solo** las lee la Pages Function: nunca las prefijes con `VITE_`.

---

## Cómo funciona el formulario

1. `Contact.tsx` valida con `validateContact()` de `src/lib/contact.ts`.
2. Hace `POST /api/contact` con el JSON.
3. `functions/api/contact.ts` revalida, revisa el honeypot, verifica Turnstile
   (si está configurado) y envía el correo por Resend.
4. Responde `{ ok: true }` o `{ error, errors }`.

En `npm run dev` no existen las Pages Functions, así que `vite.config.ts`
incluye un middleware que simula el endpoint: imprime el payload en la
terminal y responde `ok`. Para probar la función real:

```bash
npm run preview:cf
```

---

## Deploy en Cloudflare Pages

### Opción A — integración con Git (recomendada)

1. Subir el repositorio a GitHub.
2. Cloudflare → **Workers & Pages** → **Create** → **Pages** → conectar el repo.
3. Configuración del build:
   - Build command: `npm run build`
   - Output directory: `dist`
   - `NODE_VERSION` = `20`
4. **Settings → Environment variables**: agregar las 6 variables de la tabla.
   - `VITE_SITE_URL=https://veltradev.com`
   - `CONTACT_TO=contact@veltradev.com`
   - `CONTACT_FROM=Veltra Dev <contact@veltradev.com>`
5. **Custom domains**: agregar `veltradev.com`.

Cada push a `main` despliega automáticamente.

### Antes del primer envío real

1. **Resend → Domains**: agregar `veltradev.com` y crear los registros DNS que
   indica (SPF, DKIM). Sin dominio verificado, Resend rechaza el envío.
   `onboarding@resend.dev` solo puede enviar al correo dueño de la cuenta.
2. **Cloudflare → Email Routing**: crear `contact@veltradev.com` y redirigirlo
   a tu correo personal.
3. **Turnstile** (recomendado): crear el widget en Cloudflare → Turnstile, y
   copiar la site key a `VITE_TURNSTILE_SITE_KEY` y el secret a
   `TURNSTILE_SECRET`. Sin esto el formulario queda protegido solo por el
   honeypot.
4. **Rate limiting** (alternativa o refuerzo si no usas Turnstile): en
   Cloudflare → Security → WAF → Rate limiting rules, limitar
   `POST /api/contact` a ~5 peticiones por minuto por IP.

### Opción B — desde la terminal

```bash
npx wrangler login
npm run deploy
```

### Después del primer deploy

- Verificar `https://veltradev.com/api/contact` con un envío real.
- Enviar `https://veltradev.com/sitemap.xml` en Google Search Console.
- **Web Analytics**: activar en el dashboard (sin cookies, sin banner).

---

## Decisiones que conviene conocer

- **El dominio vive en un solo lugar** (`VITE_SITE_URL`). `robots.txt` y
  `sitemap.xml` se generan en el build, no son archivos sueltos.
- **Turnstile es opcional en ambos extremos**: sin claves, el formulario
  funciona igual.
- **Las métricas de `Stats` son defendibles** (72 h, 2 en 1, 90 días). No hay
  porcentajes inventados.
- **El sitio no publica casos ni métricas de clientes.** `Areas` describe
  sectores y problemas típicos; no afirma proyectos entregados.
- **Contraste AA** verificado en los 12 pares de color del sitio.
