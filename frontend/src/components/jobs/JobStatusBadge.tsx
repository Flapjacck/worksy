import type { JobStatus } from '@/types/job'

const STATUS_CONFIG: Record<JobStatus, { label: string; className: string }> = {
  open: { label: 'Open', className: 'bg-green-100 text-green-800' },
  claimed: { label: 'Claimed', className: 'bg-blue-100 text-blue-800' },
  in_progress: { label: 'In Progress', className: 'bg-amber-100 text-amber-800' },
  pending_confirmation: { label: 'Awaiting Codes', className: 'bg-purple-100 text-purple-800' },
  completed: { label: 'Completed', className: 'bg-worksy-border/50 text-worksy-muted' },
  disputed: { label: 'Disputed', className: 'bg-red-100 text-red-800' },
}

export function JobStatusBadge({ status }: { status: JobStatus }) {
  const config = STATUS_CONFIG[status]
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${config.className}`}>
      {config.label}
    </span>
  )
}
