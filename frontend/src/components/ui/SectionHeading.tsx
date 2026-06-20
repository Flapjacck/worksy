type Props = {
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

export function SectionHeading({ title, subtitle, align = 'left' }: Props) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left'
  return (
    <div className={`mb-6 ${alignClass}`}>
      <h2 className="font-display text-2xl font-bold text-worksy-ink md:text-3xl">{title}</h2>
      {subtitle && <p className="mt-2 text-worksy-muted">{subtitle}</p>}
    </div>
  )
}
