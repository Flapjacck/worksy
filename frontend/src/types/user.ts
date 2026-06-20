export type UserRole = 'guest' | 'resident' | 'student' | 'admin'

export type DemoRole = 'resident' | 'student' | 'admin'

export type User = {
  id: string
  name: string
  email: string
  role: UserRole
  avatarInitials: string
}

export type WorkerProfile = {
  userId: string
  jobsCompleted: number
  rating: number
  reviewCount: number
  totalEarnings: number
  reliabilityScore: number
  badgeIds: string[]
  leaderboardOptIn: boolean
}

export type Dispute = {
  id: string
  jobId: string
  jobTitle: string
  reportedBy: string
  reason: string
  status: 'open' | 'resolved'
  createdAt: string
}

export type PendingVerification = {
  id: string
  name: string
  email: string
  submittedAt: string
}
