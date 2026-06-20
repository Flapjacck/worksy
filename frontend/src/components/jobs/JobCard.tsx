import { Link } from 'react-router-dom'
import { getCategoryIcon, getCategoryLabel } from '@/constants/categories'
import { JobPayBreakdown } from '@/components/jobs/JobPayBreakdown'
import { JobStatusBadge } from '@/components/jobs/JobStatusBadge'
import { Card } from '@/components/ui/Card'
import type { Job } from '@/types/job'

type Props = {
  job: Job
  showBreakdown?: boolean
}

export function JobCard({ job, showBreakdown = false }: Props) {
  const date = new Date(job.scheduledAt).toLocaleDateString('en-CA', {
    weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
  })

  return (
    <Card className="transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xl" aria-hidden="true">{getCategoryIcon(job.category)}</span>
          <span className="text-xs font-medium text-worksy-muted">{getCategoryLabel(job.category)}</span>
        </div>
        <JobStatusBadge status={job.status} />
      </div>

      <Link to={`/jobs/${job.id}`} className="mt-3 block">
        <h3 className="font-display text-lg font-semibold text-worksy-ink hover:text-worksy-red">
          {job.title}
        </h3>
      </Link>

      <p className="mt-2 line-clamp-2 text-sm text-worksy-muted">{job.description}</p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-worksy-muted">
        <span>📍 {job.address}</span>
        <span>🕐 {date}</span>
        <span>⏱ ~{job.estimatedHours}h</span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-worksy-border pt-4">
        <JobPayBreakdown payAmount={job.payAmount} compact />
        {job.workerName && (
          <span className="text-xs text-worksy-muted">Worker: {job.workerName}</span>
        )}
      </div>

      {showBreakdown && (
        <div className="mt-4">
          <JobPayBreakdown payAmount={job.payAmount} />
        </div>
      )}
    </Card>
  )
}
