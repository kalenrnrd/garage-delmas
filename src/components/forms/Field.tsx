import type { ReactNode } from 'react'

type Props = {
  id: string
  label: string
  required?: boolean
  error?: string
  hint?: string
  children: ReactNode
  className?: string
}

/** Libellé + champ + message d'aide ou d'erreur relié par aria-describedby. */
export function Field({ id, label, required, error, hint, children, className = '' }: Props) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[14px] font-semibold text-ink">
        {label}
        {required ? (
          <span className="text-red" aria-hidden="true">
            {' '}
            *
          </span>
        ) : (
          <span className="font-normal text-muted"> (facultatif)</span>
        )}
      </label>
      <div className="mt-1.5">{children}</div>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-[13px] text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[13px] font-medium text-red-dark">
          {error}
        </p>
      )}
    </div>
  )
}

export const inputClass = (invalid: boolean) =>
  `block w-full rounded-[2px] border bg-white px-3.5 py-3 text-[15.5px] text-ink placeholder:text-muted/70 transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ink ${
    invalid ? 'border-red' : 'border-line hover:border-ink/40'
  }`
