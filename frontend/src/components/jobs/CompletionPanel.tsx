import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'

type Props = {
  code: string
  role: 'resident' | 'student'
}

export function CompletionPanel({ code, role }: Props) {
  const [entered, setEntered] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (entered.toUpperCase() === code) setConfirmed(true)
  }

  if (confirmed) {
    return (
      <Card className="border-worksy-success/30 bg-green-50">
        <p className="font-semibold text-worksy-success">✓ Code verified — waiting for other party</p>
        <p className="mt-1 text-sm text-worksy-muted">
          Once both parties confirm, payment will be released automatically.
        </p>
      </Card>
    )
  }

  return (
    <Card className="border-worksy-red/20">
      <h3 className="font-display text-lg font-semibold text-worksy-ink">Confirm job completion</h3>
      <p className="mt-2 text-sm text-worksy-muted">
        Enter the verification code shared with you and the {role === 'resident' ? 'worker' : 'employer'}.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
        <Input
          label="Verification code"
          placeholder="e.g. G8K4M2"
          value={entered}
          onChange={(e) => setEntered(e.target.value)}
          maxLength={6}
          className="uppercase sm:flex-1"
        />
        <Button type="submit" className="sm:mb-0">Verify</Button>
      </form>
      <p className="mt-3 text-xs text-worksy-muted">Demo code: {code}</p>
    </Card>
  )
}
