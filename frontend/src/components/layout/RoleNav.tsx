import { NavLink } from 'react-router-dom'
import type { DemoRole } from '@/types/user'

type NavItem = { to: string; label: string }

const NAV_BY_ROLE: Record<DemoRole, NavItem[]> = {
  resident: [
    { to: '/post-job', label: 'Post Job' },
    { to: '/my-jobs', label: 'My Jobs' },
    { to: '/leaderboard', label: 'Leaderboard' },
  ],
  student: [
    { to: '/jobs', label: 'Browse Jobs' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/profile', label: 'Profile' },
    { to: '/leaderboard', label: 'Leaderboard' },
  ],
  admin: [
    { to: '/admin', label: 'Admin' },
    { to: '/leaderboard', label: 'Leaderboard' },
  ],
}

export function RoleNav({ role }: { role: DemoRole }) {
  const items = NAV_BY_ROLE[role]

  return (
    <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive ? 'bg-worksy-red/10 text-worksy-red' : 'text-worksy-muted hover:text-worksy-ink'
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}

export function MobileRoleNav({ role }: { role: DemoRole }) {
  const items = NAV_BY_ROLE[role]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-worksy-border bg-white md:hidden" aria-label="Mobile navigation">
      <div className="flex justify-around py-2">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center px-3 py-1 text-xs font-medium ${
                isActive ? 'text-worksy-red' : 'text-worksy-muted'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
