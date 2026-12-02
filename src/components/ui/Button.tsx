import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'dark' | 'outline' | 'outline-light'
type Size = 'md' | 'sm'

const base =
  'inline-flex items-center justify-center gap-2 rounded-[2px] font-semibold whitespace-nowrap transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<Variant, string> = {
  primary: 'bg-red text-white hover:bg-red-dark',
  dark: 'bg-ink text-white hover:bg-graphite',
  outline: 'border border-ink/70 text-ink hover:bg-ink hover:text-paper',
  'outline-light': 'border border-white/50 text-white hover:bg-white hover:text-ink',
}

const sizes: Record<Size, string> = {
  md: 'h-12 px-6 text-[15px]',
  sm: 'h-10 px-4 text-sm',
}

type Common = { variant?: Variant; size?: Size; children: ReactNode; className?: string }

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      {children}
    </a>
  )
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      {children}
    </button>
  )
}
