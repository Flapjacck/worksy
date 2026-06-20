import { calcWorkerPayout } from '@/constants/fees'
import { DEMO_JOBS, PRIMARY_DEMO_RESIDENT, PRIMARY_DEMO_STUDENT } from '@/data/seed'
import type { Job, JobCategory, JobStatus } from '@/types/job'

export function getJobById(id: string): Job | undefined {
  return DEMO_JOBS.find((j) => j.id === id)
}

export function filterJobs(
  jobs: Job[],
  opts: { category?: JobCategory | 'all'; search?: string; status?: JobStatus | 'all' },
): Job[] {
  return jobs.filter((job) => {
    if (opts.category && opts.category !== 'all' && job.category !== opts.category) return false
    if (opts.status && opts.status !== 'all' && job.status !== opts.status) return false
    if (opts.search) {
      const q = opts.search.toLowerCase()
      return job.title.toLowerCase().includes(q) || job.description.toLowerCase().includes(q)
    }
    return true
  })
}

export function getOpenJobs(): Job[] {
  return DEMO_JOBS.filter((j) => j.status === 'open')
}

export function getResidentJobs(residentId = PRIMARY_DEMO_RESIDENT.id): Job[] {
  return DEMO_JOBS.filter((j) => j.postedById === residentId)
}

export function getWorkerJobs(workerId = PRIMARY_DEMO_STUDENT.id): Job[] {
  return DEMO_JOBS.filter((j) => j.workerId === workerId)
}

export function getWorkerActiveJobs(workerId = PRIMARY_DEMO_STUDENT.id): Job[] {
  return getWorkerJobs(workerId).filter((j) =>
    ['claimed', 'in_progress', 'pending_confirmation'].includes(j.status),
  )
}

export { calcWorkerPayout }
