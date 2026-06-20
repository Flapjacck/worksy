import type { SelectHTMLAttributes } from 'react'

type Option = { value: string; label: string }

type Props = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string
  options: Option[]
}

export function Select({ label, options, id, className = '', ...props }: Props) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-worksy-ink">
          {label}
        </label>
      )}
      <select
        id={inputId}
        className={`rounded-lg border border-worksy-border bg-white px-4 py-2.5 text-sm text-worksy-ink focus:border-worksy-red focus:outline-none focus:ring-2 focus:ring-worksy-red/20 ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  )
}
