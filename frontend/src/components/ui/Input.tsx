import type { InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  error?: string
}

export function Input({ label, error, id, className = '', ...props }: Props) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-worksy-ink">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`rounded-lg border border-worksy-border bg-white px-4 py-2.5 text-sm text-worksy-ink placeholder:text-worksy-muted focus:border-worksy-red focus:outline-none focus:ring-2 focus:ring-worksy-red/20 ${error ? 'border-red-500' : ''} ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  )
}
