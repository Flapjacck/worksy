import { formatCurrency } from '@/constants/fees'
import { StarRating } from '@/components/ui/StarRating'
import type { LeaderboardEntry } from '@/types/badge'

type Props = {
  entry: LeaderboardEntry
}

export function LeaderboardRow({ entry }: Props) {
  const medal = entry.rank === 1 ? '🥇' : entry.rank === 2 ? '🥈' : entry.rank === 3 ? '🥉' : null

  return (
    <tr className="border-b border-worksy-border last:border-0">
      <td className="py-4 pr-4 font-display text-lg font-bold text-worksy-ink">
        {medal ?? `#${entry.rank}`}
      </td>
      <td className="py-4 pr-4 font-semibold text-worksy-ink">{entry.displayName}</td>
      <td className="hidden py-4 pr-4 text-worksy-muted sm:table-cell">{entry.jobsCompleted}</td>
      <td className="hidden py-4 pr-4 md:table-cell">
        <StarRating rating={entry.rating} size="sm" />
      </td>
      <td className="hidden py-4 pr-4 text-worksy-muted lg:table-cell">{entry.reliabilityScore}%</td>
      <td className="py-4 font-semibold text-worksy-success">{formatCurrency(entry.earnings)}</td>
    </tr>
  )
}
