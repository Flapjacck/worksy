import { DEMO_DISPUTES } from '@/data/seed'
import { Card } from '@/components/ui/Card'
import { BadgePill } from '@/components/ui/BadgePill'

export function DisputeList() {
  return (
    <div className="space-y-4">
      {DEMO_DISPUTES.map((dispute) => (
        <Card key={dispute.id} padding="sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h4 className="font-semibold text-worksy-ink">{dispute.jobTitle}</h4>
              <p className="mt-1 text-sm text-worksy-muted">Reported by {dispute.reportedBy}</p>
            </div>
            <BadgePill label={dispute.status} variant={dispute.status === 'open' ? 'red' : 'neutral'} />
          </div>
          <p className="mt-3 text-sm text-worksy-ink">{dispute.reason}</p>
          <p className="mt-2 text-xs text-worksy-muted">
            {new Date(dispute.createdAt).toLocaleDateString('en-CA', { dateStyle: 'medium' })}
          </p>
        </Card>
      ))}
    </div>
  )
}
