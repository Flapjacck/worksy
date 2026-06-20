import { WORKER_DEPOSIT, formatCurrency } from '@/constants/fees'
import { Card } from '@/components/ui/Card'

type Props = {
  hasHeldDeposit?: boolean
}

export function DepositBanner({ hasHeldDeposit = false }: Props) {
  return (
    <Card className="border-worksy-gold/40 bg-worksy-gold/10" padding="sm">
      <div className="flex items-start gap-3">
        <span className="text-2xl" aria-hidden="true">🔒</span>
        <div>
          <h4 className="font-semibold text-worksy-ink">
            {formatCurrency(WORKER_DEPOSIT)} commitment deposit required
          </h4>
          <p className="mt-1 text-sm text-worksy-muted">
            {hasHeldDeposit
              ? 'You have a deposit on hold — no additional payment needed for this job.'
              : 'A refundable deposit ensures reliability. Returned after completion or kept for your next job.'}
          </p>
        </div>
      </div>
    </Card>
  )
}
