import { DEMO_PENDING_VERIFICATIONS } from '@/data/seed'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

export function UserVerificationList() {
  return (
    <div className="space-y-4">
      {DEMO_PENDING_VERIFICATIONS.map((user) => (
        <Card key={user.id} padding="sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h4 className="font-semibold text-worksy-ink">{user.name}</h4>
              <p className="text-sm text-worksy-muted">{user.email}</p>
              <p className="mt-1 text-xs text-worksy-muted">
                Submitted {new Date(user.submittedAt).toLocaleDateString('en-CA', { dateStyle: 'medium' })}
              </p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline">Reject</Button>
              <Button size="sm">Approve</Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
