import { getWorkerActiveJobs, getWorkerJobs } from '@/data/selectors'
import { JobList } from '@/components/jobs/JobList'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { StatCard } from '@/components/ui/StatCard'
import { DepositBanner } from '@/components/jobs/DepositBanner'
import { DEMO_WORKER_PROFILES, PRIMARY_DEMO_STUDENT } from '@/data/seed'

export function WorkerDashboardPage() {
  const activeJobs = getWorkerActiveJobs()
  const allJobs = getWorkerJobs()
  const profile = DEMO_WORKER_PROFILES.find((p) => p.userId === PRIMARY_DEMO_STUDENT.id)!

  return (
    <div>
      <SectionHeading title="Worker dashboard" subtitle="Your active jobs and stats" />

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <StatCard label="Active jobs" value={activeJobs.length} icon="📋" />
        <StatCard label="Total completed" value={profile.jobsCompleted} icon="✅" />
        <StatCard label="Reliability" value={`${profile.reliabilityScore}%`} icon="🎯" />
      </div>

      <DepositBanner hasHeldDeposit />

      <h3 className="mt-8 mb-4 font-display text-xl font-semibold text-worksy-ink">Active jobs</h3>
      <JobList
        jobs={activeJobs}
        emptyTitle="No active jobs"
        emptyDescription="Browse available jobs and accept one that fits your schedule."
      />

      <h3 className="mt-8 mb-4 font-display text-xl font-semibold text-worksy-ink">All your jobs</h3>
      <JobList jobs={allJobs} emptyTitle="No jobs yet" />
    </div>
  )
}
