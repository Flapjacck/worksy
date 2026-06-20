import { useState } from 'react'
import { JOB_CATEGORIES } from '@/constants/categories'
import { formatCurrency } from '@/constants/fees'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { JobPayBreakdown } from '@/components/jobs/JobPayBreakdown'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { Card } from '@/components/ui/Card'

export function JobForm() {
  const [submitted, setSubmitted] = useState(false)
  const [payAmount, setPayAmount] = useState('45')

  if (submitted) {
    return (
      <Card className="border-worksy-success/30 bg-green-50 text-center">
        <span className="text-4xl" aria-hidden="true">✓</span>
        <h3 className="mt-3 font-display text-xl font-bold text-worksy-ink">Job posted & payment held in escrow</h3>
        <p className="mt-2 text-sm text-worksy-muted">
          {formatCurrency(Number(payAmount))} is securely held until the job is completed and verified.
        </p>
      </Card>
    )
  }

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}
      className="space-y-5"
    >
      <Input label="Job title" placeholder="e.g. Driveway snow shoveling" required />
      <Textarea label="Description" placeholder="Describe what needs to be done..." required />
      <Select
        label="Category"
        options={JOB_CATEGORIES.map((c) => ({ value: c.id, label: `${c.icon} ${c.label}` }))}
        required
      />
      <Input label="Address" placeholder="Street address in Guelph" required />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Date & time" type="datetime-local" required />
        <Input
          label="Payment amount (CAD)"
          type="number"
          min="10"
          value={payAmount}
          onChange={(e) => setPayAmount(e.target.value)}
          required
        />
      </div>
      <Input label="Estimated hours" type="number" min="0.5" step="0.5" placeholder="1.5" required />

      <JobPayBreakdown payAmount={Number(payAmount) || 0} />

      <Card padding="sm" className="bg-worksy-cream">
        <p className="text-sm text-worksy-muted">
          💳 Payment will be collected upfront and held in escrow until both parties confirm completion.
        </p>
      </Card>

      <Button type="submit" size="lg" className="w-full sm:w-auto">
        Post job & pay {formatCurrency(Number(payAmount) || 0)}
      </Button>
    </form>
  )
}
