import { Link } from 'react-router-dom'
import { useDemoRole } from '@/hooks/useDemoRole'
import type { DemoRole } from '@/types/user'
import { RoleNav } from './RoleNav'

const ROLES: { value: DemoRole; label: string }[] = [
  { value: 'resident', label: 'Resident' },
  { value: 'student', label: 'Student' },
  { value: 'admin', label: 'Admin' },
]

export function Header() {
  const { role, setRole } = useDemoRole()

  return (
    <header className="sticky top-0 z-50 border-b border-worksy-border bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-worksy-red font-display text-lg font-bold text-white">
            W
          </span>
          <span className="font-display text-xl font-bold text-worksy-ink">Worksy</span>
        </Link>

        <RoleNav role={role} />

        <div className="flex items-center gap-2">
          <span className="hidden text-xs text-worksy-muted sm:inline">Demo as:</span>
          <div className="flex rounded-lg border border-worksy-border p-0.5" role="group" aria-label="Demo role switcher">
            {ROLES.map((r) => (
              <button
                key={r.value}
                type="button"
                onClick={() => setRole(r.value)}
                aria-pressed={role === r.value}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors sm:px-3 sm:text-sm ${
                  role === r.value
                    ? 'bg-worksy-red text-white'
                    : 'text-worksy-muted hover:text-worksy-ink'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
