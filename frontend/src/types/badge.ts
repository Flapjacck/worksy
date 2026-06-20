export type Badge = {
  id: string
  label: string
  description: string
  icon: string
}

export type LeaderboardEntry = {
  rank: number
  userId: string
  displayName: string
  jobsCompleted: number
  rating: number
  earnings: number
  reliabilityScore: number
}
