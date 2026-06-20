import type { JobCategory } from '@/types/job'

export type CategoryMeta = {
  id: JobCategory
  label: string
  icon: string
  description: string
}

export const JOB_CATEGORIES: CategoryMeta[] = [
  { id: 'lawn', label: 'Lawn & Yard', icon: '🌿', description: 'Mowing, raking, yard cleanup' },
  { id: 'snow', label: 'Snow Removal', icon: '❄️', description: 'Shoveling driveways and walkways' },
  { id: 'moving', label: 'Moving Help', icon: '📦', description: 'Furniture and heavy lifting' },
  { id: 'pet_care', label: 'Pet Care', icon: '🐾', description: 'Dog walking and pet sitting' },
  { id: 'cleaning', label: 'Cleaning', icon: '🧹', description: 'House cleaning and tidying' },
  { id: 'errands', label: 'Errands', icon: '🛒', description: 'Groceries and pickups' },
  { id: 'labour', label: 'General Labour', icon: '🔧', description: 'Setup, takedown, odd jobs' },
]

export function getCategoryLabel(id: JobCategory): string {
  return JOB_CATEGORIES.find((c) => c.id === id)?.label ?? id
}

export function getCategoryIcon(id: JobCategory): string {
  return JOB_CATEGORIES.find((c) => c.id === id)?.icon ?? '📋'
}
