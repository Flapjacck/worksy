import {
  DEMO_STUDENTS,
  DEMO_WORKER_PROFILES,
  PRIMARY_DEMO_STUDENT,
} from '@/data/seed'
import { formatCurrency } from '@/constants/fees'
import { StarRating } from '@/components/ui/StarRating'

export function ProfileHeader() {
  const user = DEMO_STUDENTS.find((s) => s.id === PRIMARY_DEMO_STUDENT.id)!
  const profile = DEMO_WORKER_PROFILES.find((p) => p.userId === user.id)!

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-worksy-red font-display text-2xl font-bold text-white">
        {user.avatarInitials}
      </div>
      <div className="text-center sm:text-left">
        <h1 className="font-display text-2xl font-bold text-worksy-ink">{user.name}</h1>
        <p className="text-sm text-worksy-muted">{user.email}</p>
        <div className="mt-2 flex items-center justify-center gap-2 sm:justify-start">
          <StarRating rating={profile.rating} />
          <span className="text-sm text-worksy-muted">({profile.reviewCount} reviews)</span>
        </div>
        <p className="mt-1 text-sm font-medium text-worksy-success">
          {formatCurrency(profile.totalEarnings)} earned · {profile.jobsCompleted} jobs
        </p>
      </div>
    </div>
  )
}
