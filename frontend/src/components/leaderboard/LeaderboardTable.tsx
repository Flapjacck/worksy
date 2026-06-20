import { DEMO_LEADERBOARD } from '@/data/seed'
import { LeaderboardRow } from '@/components/leaderboard/LeaderboardRow'
import { Card } from '@/components/ui/Card'

export function LeaderboardTable() {
  return (
    <Card padding="sm" className="overflow-x-auto">
      <table className="w-full min-w-[480px] text-left text-sm">
        <thead>
          <tr className="border-b border-worksy-border text-worksy-muted">
            <th className="pb-3 pr-4 font-medium">Rank</th>
            <th className="pb-3 pr-4 font-medium">Worker</th>
            <th className="hidden pb-3 pr-4 font-medium sm:table-cell">Jobs</th>
            <th className="hidden pb-3 pr-4 font-medium md:table-cell">Rating</th>
            <th className="hidden pb-3 pr-4 font-medium lg:table-cell">Reliability</th>
            <th className="pb-3 font-medium">Earnings</th>
          </tr>
        </thead>
        <tbody>
          {DEMO_LEADERBOARD.map((entry) => (
            <LeaderboardRow key={entry.userId} entry={entry} />
          ))}
        </tbody>
      </table>
    </Card>
  )
}
