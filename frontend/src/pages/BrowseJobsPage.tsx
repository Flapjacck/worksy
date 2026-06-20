import { useMemo, useState } from 'react'
import { DEMO_JOBS } from '@/data/seed'
import { filterJobs } from '@/data/selectors'
import { JobFilters } from '@/components/jobs/JobFilters'
import { JobList } from '@/components/jobs/JobList'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { JobCategory } from '@/types/job'

export function BrowseJobsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<JobCategory | 'all'>('all')

  const jobs = useMemo(
    () => filterJobs(DEMO_JOBS, { search, category, status: 'open' }),
    [search, category],
  )

  return (
    <div>
      <SectionHeading
        title="Browse available jobs"
        subtitle="Pick jobs that fit your schedule — verified U of G students only"
      />
      <JobFilters
        search={search}
        category={category}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
      />
      <JobList
        jobs={jobs}
        emptyTitle="No open jobs match your filters"
        emptyDescription="Try adjusting your search or category filter."
      />
    </div>
  )
}
