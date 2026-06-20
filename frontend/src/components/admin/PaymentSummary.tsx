import { DEMO_PAYMENT_SUMMARY } from '@/data/seed'
import { formatCurrency } from '@/constants/fees'
import { StatCard } from '@/components/ui/StatCard'

export function PaymentSummary() {
  const s = DEMO_PAYMENT_SUMMARY

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <StatCard label="Total in escrow" value={formatCurrency(s.totalEscrow)} icon="💰" />
      <StatCard label="Pending release" value={formatCurrency(s.pendingRelease)} icon="⏳" />
      <StatCard label="Platform revenue (15%)" value={formatCurrency(s.platformRevenue)} icon="📊" />
      <StatCard label="Active worker deposits" value={formatCurrency(s.activeDeposits)} icon="🔒" />
    </div>
  )
}
