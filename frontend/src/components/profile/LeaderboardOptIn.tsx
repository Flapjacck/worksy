import { useState } from 'react'
import { DEMO_WORKER_PROFILES, PRIMARY_DEMO_STUDENT } from '@/data/seed'
import { Card } from '@/components/ui/Card'

export function LeaderboardOptIn() {
  const profile = DEMO_WORKER_PROFILES.find((p) => p.userId === PRIMARY_DEMO_STUDENT.id)!
  const [optIn, setOptIn] = useState(profile.leaderboardOptIn)

  return (
    <Card padding="sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-worksy-ink">Leaderboard visibility</p>
          <p className="text-sm text-worksy-muted">
            Show your name on the public worker leaderboard
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={optIn}
          onClick={() => setOptIn(!optIn)}
          className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${optIn ? 'bg-worksy-red' : 'bg-worksy-border'}`}
        >
          <span
            className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${optIn ? 'translate-x-5' : ''}`}
          />
        </button>
      </div>
    </Card>
  )
}
