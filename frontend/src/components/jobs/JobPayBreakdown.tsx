import { calcPlatformFee, calcWorkerPayout, formatCurrency } from '@/constants/fees'

type Props = {
  payAmount: number
  compact?: boolean
}

export function JobPayBreakdown({ payAmount, compact = false }: Props) {
  const fee = calcPlatformFee(payAmount)
  const payout = calcWorkerPayout(payAmount)

  if (compact) {
    return (
      <span className="font-semibold text-worksy-ink">{formatCurrency(payAmount)}</span>
    )
  }

  return (
    <div className="rounded-lg bg-worksy-cream p-4 text-sm">
      <div className="flex justify-between">
        <span className="text-worksy-muted">Job payment</span>
        <span className="font-medium">{formatCurrency(payAmount)}</span>
      </div>
      <div className="mt-1 flex justify-between">
        <span className="text-worksy-muted">Platform fee (15%)</span>
        <span className="text-worksy-muted">−{formatCurrency(fee)}</span>
      </div>
      <div className="mt-2 flex justify-between border-t border-worksy-border pt-2 font-semibold">
        <span>Worker receives</span>
        <span className="text-worksy-success">{formatCurrency(payout)}</span>
      </div>
    </div>
  )
}
