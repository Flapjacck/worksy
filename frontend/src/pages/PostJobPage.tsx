import { JobForm } from '@/components/jobs/JobForm'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'

export function PostJobPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <SectionHeading
        title="Post a job"
        subtitle="Describe what you need and set your price — payment is held in escrow"
      />
      <Card>
        <JobForm />
      </Card>
    </div>
  )
}
