import { LeaderboardTable } from '@/components/leaderboard/LeaderboardTable'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'

export function LeaderboardPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <SectionHeading
        title="Worker leaderboard"
        subtitle="Top performers who opted in — climb the ranks by completing quality jobs"
        align="center"
      />
      <LeaderboardTable />
      <Card className="mt-6" padding="sm">
        <p className="text-center text-sm text-worksy-muted">
          Rankings based on jobs completed, ratings, earnings, and reliability score.
          Workers can opt in or out from their profile settings.
        </p>
      </Card>
    </div>
  )
}
