export function Footer() {
  return (
    <footer className="border-t border-worksy-border bg-white py-8">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="font-display text-lg font-bold text-worksy-ink">Worksy</p>
          <p className="text-sm text-worksy-muted">
            Trusted University of Guelph students for everyday tasks in Guelph.
          </p>
          <p className="text-xs text-worksy-muted">© 2026 Worksy. Demo MVP.</p>
        </div>
      </div>
    </footer>
  )
}
