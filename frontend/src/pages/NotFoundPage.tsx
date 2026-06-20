import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <span className="text-6xl" aria-hidden="true">404</span>
      <h1 className="mt-4 font-display text-2xl font-bold text-worksy-ink">Page not found</h1>
      <p className="mt-2 text-worksy-muted">The page you're looking for doesn't exist.</p>
      <Link to="/" className="mt-6"><Button>Go home</Button></Link>
    </div>
  )
}
