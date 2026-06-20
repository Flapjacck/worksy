import { JOB_CATEGORIES } from '@/constants/categories'
import type { JobCategory } from '@/types/job'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'

type Props = {
  search: string
  category: JobCategory | 'all'
  onSearchChange: (value: string) => void
  onCategoryChange: (value: JobCategory | 'all') => void
}

export function JobFilters({ search, category, onSearchChange, onCategoryChange }: Props) {
  const categoryOptions = [
    { value: 'all', label: 'All categories' },
    ...JOB_CATEGORIES.map((c) => ({ value: c.id, label: c.label })),
  ]

  return (
    <div className="mb-6 grid gap-4 sm:grid-cols-2">
      <Input
        label="Search jobs"
        placeholder="Search by title or description..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <Select
        label="Category"
        options={categoryOptions}
        value={category}
        onChange={(e) => onCategoryChange(e.target.value as JobCategory | 'all')}
      />
    </div>
  )
}
