import { JobCard } from '@/components/jobs/JobCard'
import { EmptyState } from '@/components/ui/EmptyState'
import type { Job } from '@/types/job'

type Props = {
  jobs: Job[]
  emptyTitle?: string
  emptyDescription?: string
}

export function JobList({ jobs, emptyTitle = 'No jobs found', emptyDescription }: Props) {
  if (jobs.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  )
}
