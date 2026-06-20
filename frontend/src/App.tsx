import { Routes, Route } from 'react-router-dom'
import { DemoRoleProvider } from '@/context/DemoRoleProvider'
import { AppShell } from '@/components/layout/AppShell'
import { LandingPage } from '@/pages/LandingPage'
import { BrowseJobsPage } from '@/pages/BrowseJobsPage'
import { JobDetailPage } from '@/pages/JobDetailPage'
import { PostJobPage } from '@/pages/PostJobPage'
import { MyJobsPage } from '@/pages/MyJobsPage'
import { WorkerDashboardPage } from '@/pages/WorkerDashboardPage'
import { ProfilePage } from '@/pages/ProfilePage'
import { LeaderboardPage } from '@/pages/LeaderboardPage'
import { AdminPage } from '@/pages/AdminPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

export default function App() {
  return (
    <DemoRoleProvider>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<LandingPage />} />
          <Route path="jobs" element={<BrowseJobsPage />} />
          <Route path="jobs/:id" element={<JobDetailPage />} />
          <Route path="post-job" element={<PostJobPage />} />
          <Route path="my-jobs" element={<MyJobsPage />} />
          <Route path="dashboard" element={<WorkerDashboardPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="leaderboard" element={<LeaderboardPage />} />
          <Route path="admin" element={<AdminPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </DemoRoleProvider>
  )
}
