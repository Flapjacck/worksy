import { useContext } from 'react'
import { DemoRoleContext } from '@/context/DemoRoleContext'

export function useDemoRole() {
  const ctx = useContext(DemoRoleContext)
  if (!ctx) throw new Error('useDemoRole must be used within DemoRoleProvider')
  return ctx
}
