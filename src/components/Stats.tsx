interface Stat {
  value: string
  label: string
}

const stats: Stat[] = [
  { value: '72 h',    label: 'Diagnóstico inicial' },
  { value: '2 en 1',  label: 'Procesos y software' },
  { value: '90 días', label: 'Plan de acción incluido' },
]

export default function Stats() {
  return (
    <div className="border-t border-b border-border bg-surface">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 px-8 py-10">
        {stats.map(({ value, label }, i) => (
          <div
            key={label}
            className={`text-center py-6 md:py-0 md:px-8 ${
              i > 0 ? 'border-t md:border-t-0 md:border-l border-border' : ''
            }`}
          >
            <div className="font-display font-bold text-4xl lg:text-5xl text-accent tracking-tight leading-none">
              {value}
            </div>
            <div className="text-muted text-sm mt-2">{label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
