import { DEMO_WORKER_PROFILES, PRIMARY_DEMO_STUDENT } from '@/data/seed'
import { StatCard } from '@/components/ui/StatCard'

export function RatingSummary() {
  const profile = DEMO_WORKER_PROFILES.find((p) => p.userId === PRIMARY_DEMO_STUDENT.id)!

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <StatCard label="Jobs completed" value={profile.jobsCompleted} icon="✅" />
      <StatCard label="Average rating" value={profile.rating.toFixed(1)} icon="⭐" />
      <StatCard label="Reliability score" value={`${profile.reliabilityScore}%`} icon="🎯" />
    </div>
  )
}
