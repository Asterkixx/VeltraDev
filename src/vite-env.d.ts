/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Dominio público del sitio, sin barra final. Ej: https://veltra.dev */
  readonly VITE_SITE_URL?: string
  /** Site key pública de Cloudflare Turnstile. Si falta, no se muestra el widget. */
  readonly VITE_TURNSTILE_SITE_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module '*.png' {
  const src: string
  export default src
}
