import { getResidentJobs } from '@/data/selectors'
import { JobList } from '@/components/jobs/JobList'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

export function MyJobsPage() {
  const jobs = getResidentJobs()

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SectionHeading title="My posted jobs" subtitle="Track status and confirm completion" />
        <Link to="/post-job"><Button>Post new job</Button></Link>
      </div>
      <JobList jobs={jobs} emptyTitle="No jobs posted yet" emptyDescription="Post your first job to get help from a U of G student." />
    </div>
  )
}
