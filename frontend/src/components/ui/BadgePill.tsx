type Props = {
  label: string
  icon?: string
  variant?: 'gold' | 'red' | 'neutral'
}

const variants = {
  gold: 'bg-worksy-gold/20 text-worksy-ink border-worksy-gold/40',
  red: 'bg-worksy-red/10 text-worksy-red border-worksy-red/20',
  neutral: 'bg-worksy-border/30 text-worksy-muted border-worksy-border',
}

export function BadgePill({ label, icon, variant = 'gold' }: Props) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${variants[variant]}`}>
      {icon && <span aria-hidden="true">{icon}</span>}
      {label}
    </span>
  )
}
