type Props = {
  rating: number
  max?: number
  size?: 'sm' | 'md'
}

export function StarRating({ rating, max = 5, size = 'md' }: Props) {
  const starSize = size === 'sm' ? 'text-sm' : 'text-lg'
  return (
    <div className={`flex items-center gap-0.5 ${starSize}`} role="img" aria-label={`${rating} out of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < Math.round(rating) ? 'text-worksy-gold' : 'text-worksy-border'} aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  )
}
