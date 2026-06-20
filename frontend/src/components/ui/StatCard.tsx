type Props = {
  label: string
  value: string | number
  icon?: string
}

export function StatCard({ label, value, icon }: Props) {
  return (
    <div className="rounded-xl border border-worksy-border bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 text-sm text-worksy-muted">
        {icon && <span aria-hidden="true">{icon}</span>}
        {label}
      </div>
      <p className="mt-1 font-display text-2xl font-bold text-worksy-ink">{value}</p>
    </div>
  )
}
