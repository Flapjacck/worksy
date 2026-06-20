import { createContext } from 'react'
import type { DemoRole } from '@/types/user'

export type DemoRoleContextValue = {
  role: DemoRole
  setRole: (role: DemoRole) => void
}

export const DemoRoleContext = createContext<DemoRoleContextValue | null>(null)
