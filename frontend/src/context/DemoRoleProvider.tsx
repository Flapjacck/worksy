import { useState, type ReactNode } from 'react'
import { DemoRoleContext } from '@/context/DemoRoleContext'
import type { DemoRole } from '@/types/user'

export function DemoRoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<DemoRole>('student')
  return (
    <DemoRoleContext.Provider value={{ role, setRole }}>
      {children}
    </DemoRoleContext.Provider>
  )
}
