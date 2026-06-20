import { getBadge } from '@/constants/badges'
import { Card } from '@/components/ui/Card'

type Props = {
  badgeIds: string[]
}

export function BadgeGrid({ badgeIds }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {badgeIds.map((id) => {
        const badge = getBadge(id)
        if (!badge) return null
        return (
          <Card key={id} padding="sm" className="text-center">
            <span className="text-3xl" aria-hidden="true">{badge.icon}</span>
            <p className="mt-2 text-sm font-semibold text-worksy-ink">{badge.label}</p>
            <p className="mt-0.5 text-xs text-worksy-muted">{badge.description}</p>
          </Card>
        )
      })}
    </div>
  )
}
