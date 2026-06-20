import type { Badge } from '@/types/badge'

export const BADGES: Badge[] = [
  { id: 'first_job', label: 'First Job', description: 'Completed your first job', icon: '🥇' },
  { id: 'ten_jobs', label: '10 Jobs', description: 'Completed 10 jobs', icon: '🥈' },
  { id: 'fifty_jobs', label: '50 Jobs', description: 'Completed 50 jobs', icon: '🥉' },
  { id: 'five_star', label: 'Five-Star Worker', description: 'Maintained a 4.8+ rating', icon: '⭐' },
  { id: 'monthly_streak', label: 'Monthly Streak', description: '10 jobs in one month', icon: '🔥' },
  { id: 'top_worker', label: 'Top Worker', description: 'Ranked #1 on the leaderboard', icon: '🏆' },
  { id: 'pet_specialist', label: 'Pet Care Specialist', description: '10+ pet care jobs', icon: '🐾' },
  { id: 'yard_expert', label: 'Yard Work Expert', description: '15+ yard jobs completed', icon: '🌿' },
]

export function getBadge(id: string): Badge | undefined {
  return BADGES.find((b) => b.id === id)
}
