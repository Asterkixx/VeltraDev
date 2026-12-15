import logo from '../assets/logo.png'

export default function Footer() {
  return (
    <footer className="border-t border-border px-8 py-6">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Veltra Dev" className="w-6 h-6 object-contain" />
          <span className="font-display font-semibold text-sm">Veltra Dev</span>
        </div>
        <p className="text-muted text-xs">
          © {new Date().getFullYear()} Veltra Dev. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
