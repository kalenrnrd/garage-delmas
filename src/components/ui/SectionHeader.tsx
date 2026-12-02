import type { ReactNode } from 'react'

type Props = {
  id: string
  kicker: string
  title: ReactNode
  intro?: ReactNode
  tone?: 'light' | 'dark'
  className?: string
}

/** En-tête de section : libellé avec filet rouge, titre H2, introduction optionnelle. */
export function SectionHeader({ id, kicker, title, intro, tone = 'light', className = '' }: Props) {
  const dark = tone === 'dark'
  return (
    <header className={`max-w-2xl ${className}`}>
      <p className={`flex items-center gap-3 text-[13px] font-semibold tracking-[0.08em] uppercase ${dark ? 'text-white/60' : 'text-muted'}`}>
        <span className="h-px w-8 bg-red" aria-hidden="true" />
        {kicker}
      </p>
      <h2
        id={id}
        className={`mt-4 text-[2.1rem] leading-[1.05] font-semibold uppercase sm:text-[2.6rem] ${dark ? 'text-white' : ''}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-[16.5px] leading-relaxed ${dark ? 'text-white/70' : 'text-muted'}`}>{intro}</p>
      )}
    </header>
  )
}
