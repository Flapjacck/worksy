export type JobCategory =
  | 'lawn'
  | 'snow'
  | 'moving'
  | 'pet_care'
  | 'cleaning'
  | 'errands'
  | 'labour'

export type JobStatus =
  | 'open'
  | 'claimed'
  | 'in_progress'
  | 'pending_confirmation'
  | 'completed'
  | 'disputed'

export type Job = {
  id: string
  title: string
  description: string
  category: JobCategory
  address: string
  scheduledAt: string
  payAmount: number
  estimatedHours: number
  status: JobStatus
  postedById: string
  postedByName: string
  workerId?: string
  workerName?: string
  completionCode?: string
  rating?: number
  review?: string
}
