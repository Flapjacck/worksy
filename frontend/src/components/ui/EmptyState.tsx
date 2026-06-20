type Props = {
  title: string
  description?: string
  icon?: string
}

export function EmptyState({ title, description, icon = '📭' }: Props) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-worksy-border bg-white/50 px-6 py-12 text-center">
      <span className="text-4xl" aria-hidden="true">{icon}</span>
      <h3 className="mt-4 font-display text-lg font-semibold text-worksy-ink">{title}</h3>
      {description && <p className="mt-2 max-w-sm text-sm text-worksy-muted">{description}</p>}
    </div>
  )
}
