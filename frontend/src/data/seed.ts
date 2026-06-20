import type { LeaderboardEntry } from '@/types/badge'
import type { Job } from '@/types/job'
import type { Dispute, PendingVerification, User, WorkerProfile } from '@/types/user'

export const DEMO_RESIDENTS: User[] = [
  { id: 'r1', name: 'Margaret Chen', email: 'mchen@gmail.com', role: 'resident', avatarInitials: 'MC' },
  { id: 'r2', name: 'David Okonkwo', email: 'dokonkwo@outlook.com', role: 'resident', avatarInitials: 'DO' },
]

export const DEMO_STUDENTS: User[] = [
  { id: 's1', name: 'Sarah Mitchell', email: 'smitchell@uoguelph.ca', role: 'student', avatarInitials: 'SM' },
  { id: 's2', name: 'Alex Thompson', email: 'athompson@uoguelph.ca', role: 'student', avatarInitials: 'AT' },
  { id: 's3', name: 'Jordan Kim', email: 'jkim@uoguelph.ca', role: 'student', avatarInitials: 'JK' },
  { id: 's4', name: 'Emma Walsh', email: 'ewalsh@uoguelph.ca', role: 'student', avatarInitials: 'EW' },
]

export const DEMO_ADMIN: User = {
  id: 'a1', name: 'Admin User', email: 'admin@worksy.ca', role: 'admin', avatarInitials: 'AU',
}

export const DEMO_WORKER_PROFILES: WorkerProfile[] = [
  {
    userId: 's1', jobsCompleted: 125, rating: 4.9, reviewCount: 98,
    totalEarnings: 4250, reliabilityScore: 98, badgeIds: ['first_job', 'ten_jobs', 'five_star', 'top_worker', 'yard_expert'],
    leaderboardOptIn: true,
  },
  {
    userId: 's2', jobsCompleted: 117, rating: 4.8, reviewCount: 89,
    totalEarnings: 3890, reliabilityScore: 96, badgeIds: ['first_job', 'ten_jobs', 'monthly_streak', 'pet_specialist'],
    leaderboardOptIn: true,
  },
  {
    userId: 's3', jobsCompleted: 110, rating: 4.7, reviewCount: 82,
    totalEarnings: 3620, reliabilityScore: 94, badgeIds: ['first_job', 'ten_jobs', 'five_star'],
    leaderboardOptIn: true,
  },
  {
    userId: 's4', jobsCompleted: 12, rating: 4.6, reviewCount: 10,
    totalEarnings: 480, reliabilityScore: 88, badgeIds: ['first_job'],
    leaderboardOptIn: false,
  },
]

export const DEMO_JOBS: Job[] = [
  {
    id: 'j1', title: 'Driveway snow shoveling', description: 'Need front driveway and walkway cleared after last night\'s snowfall.',
    category: 'snow', address: '42 College Ave E, Guelph', scheduledAt: '2026-06-20T09:00:00',
    payAmount: 45, estimatedHours: 1.5, status: 'open', postedById: 'r1', postedByName: 'Margaret Chen',
  },
  {
    id: 'j2', title: 'Weekly lawn mowing', description: 'Small front and back yard, mower provided on-site.',
    category: 'lawn', address: '18 Edinburgh Rd S, Guelph', scheduledAt: '2026-06-21T10:00:00',
    payAmount: 35, estimatedHours: 1, status: 'open', postedById: 'r2', postedByName: 'David Okonkwo',
  },
  {
    id: 'j3', title: 'Help move couch to basement', description: 'Two-person lift needed for sectional couch down one flight of stairs.',
    category: 'moving', address: '7 Wyndham St N, Guelph', scheduledAt: '2026-06-22T14:00:00',
    payAmount: 60, estimatedHours: 2, status: 'open', postedById: 'r1', postedByName: 'Margaret Chen',
  },
  {
    id: 'j4', title: 'Dog walking — golden retriever', description: 'Friendly 1-hour walk around Exhibition Park. Leash provided.',
    category: 'pet_care', address: '55 Dublin St W, Guelph', scheduledAt: '2026-06-20T16:00:00',
    payAmount: 25, estimatedHours: 1, status: 'claimed', postedById: 'r2', postedByName: 'David Okonkwo',
    workerId: 's4', workerName: 'Emma Walsh',
  },
  {
    id: 'j5', title: 'Grocery pickup and delivery', description: 'Pick up order from Zehrs on Stone Road and deliver to door.',
    category: 'errands', address: '102 Stone Rd W, Guelph', scheduledAt: '2026-06-19T17:00:00',
    payAmount: 30, estimatedHours: 1, status: 'in_progress', postedById: 'r1', postedByName: 'Margaret Chen',
    workerId: 's2', workerName: 'Alex Thompson',
  },
  {
    id: 'j6', title: 'Spring yard cleanup', description: 'Rake leaves, bag debris, trim edges. Bags and tools provided.',
    category: 'lawn', address: '33 Woolwich St, Guelph', scheduledAt: '2026-06-18T11:00:00',
    payAmount: 55, estimatedHours: 3, status: 'pending_confirmation', postedById: 'r2', postedByName: 'David Okonkwo',
    workerId: 's1', workerName: 'Sarah Mitchell', completionCode: 'G8K4M2',
  },
  {
    id: 'j7', title: 'Apartment deep clean', description: 'Kitchen, bathroom, and living room before move-out inspection.',
    category: 'cleaning', address: '12 Macdonell St, Guelph', scheduledAt: '2026-06-15T09:00:00',
    payAmount: 80, estimatedHours: 4, status: 'completed', postedById: 'r1', postedByName: 'Margaret Chen',
    workerId: 's3', workerName: 'Jordan Kim', rating: 5,
    review: 'Jordan did an amazing job — spotless apartment!',
  },
  {
    id: 'j8', title: 'Event setup for backyard party', description: 'Set up 6 tables, 24 chairs, and string lights in backyard.',
    category: 'labour', address: '76 Victoria Rd N, Guelph', scheduledAt: '2026-06-17T15:00:00',
    payAmount: 70, estimatedHours: 2.5, status: 'completed', postedById: 'r2', postedByName: 'David Okonkwo',
    workerId: 's1', workerName: 'Sarah Mitchell', rating: 5,
    review: 'Sarah was fast and professional. Highly recommend!',
  },
  {
    id: 'j9', title: 'Cat sitting — weekend check-in', description: 'Feed cat and refresh litter box Saturday and Sunday morning.',
    category: 'pet_care', address: '24 Paisley St, Guelph', scheduledAt: '2026-06-14T08:00:00',
    payAmount: 40, estimatedHours: 1, status: 'disputed', postedById: 'r1', postedByName: 'Margaret Chen',
    workerId: 's4', workerName: 'Emma Walsh',
  },
  {
    id: 'j10', title: 'Heavy furniture rearrange', description: 'Move bedroom set and desk to new room layout on main floor.',
    category: 'moving', address: '9 Gordon St, Guelph', scheduledAt: '2026-06-23T13:00:00',
    payAmount: 50, estimatedHours: 2, status: 'open', postedById: 'r2', postedByName: 'David Okonkwo',
  },
]

export const DEMO_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, userId: 's1', displayName: 'Sarah M.', jobsCompleted: 125, rating: 4.9, earnings: 4250, reliabilityScore: 98 },
  { rank: 2, userId: 's2', displayName: 'Alex T.', jobsCompleted: 117, rating: 4.8, earnings: 3890, reliabilityScore: 96 },
  { rank: 3, userId: 's3', displayName: 'Jordan K.', jobsCompleted: 110, rating: 4.7, earnings: 3620, reliabilityScore: 94 },
]

export const DEMO_DISPUTES: Dispute[] = [
  {
    id: 'd1', jobId: 'j9', jobTitle: 'Cat sitting — weekend check-in',
    reportedBy: 'Margaret Chen', reason: 'Worker missed Sunday morning check-in.',
    status: 'open', createdAt: '2026-06-15T10:30:00',
  },
  {
    id: 'd2', jobId: 'j7', jobTitle: 'Apartment deep clean',
    reportedBy: 'Jordan Kim', reason: 'Resident claims additional hours were required beyond scope.',
    status: 'open', createdAt: '2026-06-16T14:00:00',
  },
]

export const DEMO_PENDING_VERIFICATIONS: PendingVerification[] = [
  { id: 'v1', name: 'Chris Patel', email: 'cpatel@uoguelph.ca', submittedAt: '2026-06-19T08:00:00' },
  { id: 'v2', name: 'Morgan Lee', email: 'mlee@uoguelph.ca', submittedAt: '2026-06-18T16:45:00' },
]

export const DEMO_PAYMENT_SUMMARY = {
  totalEscrow: 2450,
  pendingRelease: 380,
  platformRevenue: 612,
  activeDeposits: 40,
}

export const PRIMARY_DEMO_RESIDENT = DEMO_RESIDENTS[0]
export const PRIMARY_DEMO_STUDENT = DEMO_STUDENTS[0]
