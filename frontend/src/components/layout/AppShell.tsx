import { Outlet } from 'react-router-dom'
import { useDemoRole } from '@/hooks/useDemoRole'
import { Footer } from './Footer'
import { Header } from './Header'
import { MobileRoleNav } from './RoleNav'

export function AppShell() {
  const { role } = useDemoRole()

  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 pb-24 md:px-6 md:pb-8">
        <Outlet />
      </main>
      <Footer />
      <MobileRoleNav role={role} />
    </div>
  )
}
