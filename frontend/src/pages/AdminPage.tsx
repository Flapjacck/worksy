import { useState } from 'react'
import { AdminTabs, type AdminTab } from '@/components/admin/AdminTabs'
import { DisputeList } from '@/components/admin/DisputeList'
import { UserVerificationList } from '@/components/admin/UserVerificationList'
import { PaymentSummary } from '@/components/admin/PaymentSummary'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function AdminPage() {
  const [tab, setTab] = useState<AdminTab>('disputes')

  return (
    <div>
      <SectionHeading title="Admin dashboard" subtitle="Manage disputes, verifications, and payments" />
      <AdminTabs activeTab={tab} onTabChange={setTab} />

      {tab === 'disputes' && <DisputeList />}
      {tab === 'verification' && <UserVerificationList />}
      {tab === 'payments' && <PaymentSummary />}
    </div>
  )
}
