import type { TextareaHTMLAttributes } from 'react'

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string
}

export function Textarea({ label, id, className = '', ...props }: Props) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-worksy-ink">
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        className={`min-h-[100px] rounded-lg border border-worksy-border bg-white px-4 py-2.5 text-sm text-worksy-ink placeholder:text-worksy-muted focus:border-worksy-red focus:outline-none focus:ring-2 focus:ring-worksy-red/20 ${className}`}
        {...props}
      />
    </div>
  )
}
