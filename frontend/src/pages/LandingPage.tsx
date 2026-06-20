import { Link } from 'react-router-dom'
import { JOB_CATEGORIES } from '@/constants/categories'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'

const STEPS = [
  { num: '1', title: 'Post a job', desc: 'Residents describe the task and set a fair price.' },
  { num: '2', title: 'Pay upfront', desc: 'Payment is held securely in escrow until completion.' },
  { num: '3', title: 'Student accepts', desc: 'Verified U of G students pick jobs that fit their schedule.' },
  { num: '4', title: 'Confirm & pay', desc: 'Both parties enter a code to release payment.' },
]

export function LandingPage() {
  return (
    <div>
      <section className="relative overflow-hidden rounded-2xl bg-worksy-red px-6 py-16 text-white md:px-12 md:py-24">
        <div className="relative z-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-worksy-gold">
            University of Guelph · Guelph, ON
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">
            Hire trusted students for everyday tasks
          </h1>
          <p className="mt-4 text-lg text-white/90">
            Worksy connects Guelph residents with verified U of G students for flexible,
            same-day help — lawn care, moving, pet sitting, and more.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/jobs"><Button variant="secondary" size="lg">Browse jobs</Button></Link>
            <Link to="/post-job"><Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">Post a job</Button></Link>
          </div>
        </div>
        <div className="absolute -right-8 -top-8 h-64 w-64 rounded-full bg-worksy-gold/20 blur-3xl" aria-hidden="true" />
      </section>

      <section className="mt-16">
        <SectionHeading title="How it works" subtitle="Simple, secure, and built for Guelph" align="center" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <Card key={step.num} className="text-center">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-worksy-red font-display text-lg font-bold text-white">
                {step.num}
              </span>
              <h3 className="mt-3 font-display font-semibold text-worksy-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-worksy-muted">{step.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading title="Job categories" subtitle="Quick tasks students can help with today" align="center" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {JOB_CATEGORIES.map((cat) => (
            <Card key={cat.id} padding="sm" className="flex items-center gap-3">
              <span className="text-2xl" aria-hidden="true">{cat.icon}</span>
              <div>
                <p className="font-semibold text-worksy-ink">{cat.label}</p>
                <p className="text-xs text-worksy-muted">{cat.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-2xl border border-worksy-border bg-white p-8 text-center">
        <h2 className="font-display text-2xl font-bold text-worksy-ink">Ready to get started?</h2>
        <p className="mt-2 text-worksy-muted">Use the demo role switcher in the header to explore as a resident, student, or admin.</p>
        <Link to="/leaderboard" className="mt-4 inline-block">
          <Button variant="ghost">View worker leaderboard →</Button>
        </Link>
      </section>
    </div>
  )
}
