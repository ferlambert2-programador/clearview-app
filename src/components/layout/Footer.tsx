export function Footer() {
  return (
    <footer className="border-t border-border/50 py-8 mt-auto">
      <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-sm font-medium text-text-primary">
          Clearview<span className="text-accent">.</span>
        </span>
        <p className="text-xs text-text-muted">
          Análisis inteligente del mercado inmobiliario — Trenque Lauquen, Junín, La Plata
        </p>
        <p className="text-xs text-text-muted">© 2025 Clearview</p>
      </div>
    </footer>
  )
}
