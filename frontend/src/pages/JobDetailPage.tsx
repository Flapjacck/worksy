import { Link, useParams } from 'react-router-dom'
import { getCategoryIcon, getCategoryLabel } from '@/constants/categories'
import { getJobById } from '@/data/selectors'
import { useDemoRole } from '@/hooks/useDemoRole'
import { CompletionPanel } from '@/components/jobs/CompletionPanel'
import { DepositBanner } from '@/components/jobs/DepositBanner'
import { JobPayBreakdown } from '@/components/jobs/JobPayBreakdown'
import { JobStatusBadge } from '@/components/jobs/JobStatusBadge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { StarRating } from '@/components/ui/StarRating'

export function JobDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { role } = useDemoRole()
  const job = getJobById(id ?? '')

  if (!job) {
    return (
      <div className="text-center">
        <h1 className="font-display text-2xl font-bold">Job not found</h1>
        <Link to="/jobs" className="mt-4 inline-block"><Button>Browse jobs</Button></Link>
      </div>
    )
  }

  const date = new Date(job.scheduledAt).toLocaleDateString('en-CA', {
    weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit',
  })

  return (
    <div className="mx-auto max-w-2xl">
      <Link to={role === 'resident' ? '/my-jobs' : '/jobs'} className="text-sm text-worksy-muted hover:text-worksy-red">
        ← Back
      </Link>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <span className="text-sm text-worksy-muted">
            {getCategoryIcon(job.category)} {getCategoryLabel(job.category)}
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-worksy-ink">{job.title}</h1>
        </div>
        <JobStatusBadge status={job.status} />
      </div>

      <Card className="mt-6">
        <p className="text-worksy-ink">{job.description}</p>
        <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
          <div><dt className="text-worksy-muted">Location</dt><dd className="font-medium">{job.address}</dd></div>
          <div><dt className="text-worksy-muted">Scheduled</dt><dd className="font-medium">{date}</dd></div>
          <div><dt className="text-worksy-muted">Posted by</dt><dd className="font-medium">{job.postedByName}</dd></div>
          <div><dt className="text-worksy-muted">Duration</dt><dd className="font-medium">~{job.estimatedHours} hours</dd></div>
        </dl>
      </Card>

      <div className="mt-6">
        <JobPayBreakdown payAmount={job.payAmount} />
      </div>

      {job.status === 'open' && role === 'student' && (
        <div className="mt-6 space-y-4">
          <DepositBanner />
          <Button size="lg" className="w-full">Accept job & place $10 deposit</Button>
        </div>
      )}

      {job.status === 'pending_confirmation' && job.completionCode && (
        <div className="mt-6">
          <CompletionPanel code={job.completionCode} role={role === 'resident' ? 'resident' : 'student'} />
        </div>
      )}

      {job.status === 'completed' && job.rating && (
        <Card className="mt-6">
          <div className="flex items-center gap-2">
            <StarRating rating={job.rating} />
            <span className="text-sm font-medium">Resident review</span>
          </div>
          {job.review && <p className="mt-2 text-sm text-worksy-muted italic">"{job.review}"</p>}
        </Card>
      )}
    </div>
  )
}
