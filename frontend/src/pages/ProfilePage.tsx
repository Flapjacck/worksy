import { DEMO_WORKER_PROFILES, PRIMARY_DEMO_STUDENT } from '@/data/seed'
import { ProfileHeader } from '@/components/profile/ProfileHeader'
import { BadgeGrid } from '@/components/profile/BadgeGrid'
import { RatingSummary } from '@/components/profile/RatingSummary'
import { LeaderboardOptIn } from '@/components/profile/LeaderboardOptIn'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'

export function ProfilePage() {
  const profile = DEMO_WORKER_PROFILES.find((p) => p.userId === PRIMARY_DEMO_STUDENT.id)!

  return (
    <div className="mx-auto max-w-3xl">
      <Card className="mb-8">
        <ProfileHeader />
      </Card>

      <SectionHeading title="Your stats" />
      <RatingSummary />

      <SectionHeading title="Achievement badges" subtitle="Earn badges by completing jobs and maintaining quality" />
      <BadgeGrid badgeIds={profile.badgeIds} />

      <div className="mt-8">
        <LeaderboardOptIn />
      </div>

      <Card className="mt-8" padding="sm">
        <p className="text-sm text-worksy-muted">
          🎓 Verified with <strong>@uoguelph.ca</strong> email — only U of G students can accept jobs on Worksy.
        </p>
      </Card>
    </div>
  )
}
