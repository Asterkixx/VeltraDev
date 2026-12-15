# Veltra Dev — Landing Page

Stack: **React + Vite + TypeScript + Tailwind CSS**

## Estructura del proyecto

```
veltra-dev/
├── public/
├── src/
│   ├── assets/
│   │   └── logo.png
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Stats.tsx
│   │   ├── Services.tsx
│   │   ├── Process.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── vite.config.ts
```

## Cómo correrlo

```bash
# 1. Instalar dependencias
npm install

# 2. Correr en desarrollo
npm run dev

# 3. Build para producción
npm run build
```

## Personalización de colores

En `tailwind.config.js`:

```js
colors: {
  bg:      '#070D12',   // Fondo base
  surface: '#0E1A22',   // Cards y secciones
  accent:  '#00D4C8',   // Cian — color principal
  accent2: '#0D7A6B',   // Verde secundario
  muted:   '#6B8899',   // Texto secundario
  primary: '#E8F0F5',   // Texto principal
}
```

## Conectar el formulario de contacto

En `src/components/Contact.tsx`, dentro de `handleSubmit()`,
puedes conectar cualquier servicio:

- **EmailJS** — sin backend
- **Resend** — API de email moderna
- **Formspree** — solo cambia el `action` del form
