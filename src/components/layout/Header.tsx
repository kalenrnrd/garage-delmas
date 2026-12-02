import { useEffect, useMemo, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { navLinks, site } from '../../config/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { Container } from '../ui/Container'
import { ButtonLink } from '../ui/Button'
import { Logo } from './Logo'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const ids = useMemo(() => navLinks.map((l) => l.href.slice(1)), [])
  const active = useActiveSection(ids)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Menu mobile : verrouille le défilement, ferme avec Échap ou au passage en desktop
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 1024px)')
    const onMq = () => mq.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-40 bg-paper transition-shadow duration-300 ${
        scrolled || open ? 'shadow-[0_1px_0_var(--color-line)]' : ''
      }`}
    >
      <Container className={`flex items-center justify-between gap-6 transition-[height] duration-300 ${scrolled ? 'h-16' : 'h-[72px]'}`}>
        <Logo />

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-7 whitespace-nowrap">
            {navLinks.map((l) => {
              const isActive = active === l.href.slice(1)
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative py-2 text-[14.5px] font-medium transition-colors ${
                      isActive ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {l.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-red transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.contact.phoneHref}`}
            className="hidden items-center gap-2 px-3 text-[14.5px] font-semibold whitespace-nowrap text-ink 2xl:inline-flex"
          >
            <Phone className="size-4 text-red" aria-hidden="true" />
            {site.contact.phone}
          </a>
          <ButtonLink href="#contact" size="sm" className="max-sm:hidden">
            Prendre rendez-vous
          </ButtonLink>
          <a
            href={`tel:${site.contact.phoneHref}`}
            className="grid size-10 place-items-center border border-line text-ink sm:hidden"
            aria-label={`Appeler le garage au ${site.contact.phone}`}
          >
            <Phone className="size-[18px]" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center border border-line text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        hidden={!open}
        className={`fixed inset-x-0 bottom-0 overflow-y-auto border-t border-line bg-paper lg:hidden ${scrolled ? 'top-16' : 'top-[72px]'}`}
      >
        <Container className="py-6">
          <nav aria-label="Navigation mobile">
            <ul className="divide-y divide-line border-b border-line">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-4 font-display text-2xl font-semibold tracking-wide uppercase"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 grid gap-3">
            <ButtonLink href="#contact" onClick={() => setOpen(false)}>
              Prendre rendez-vous
            </ButtonLink>
            <ButtonLink href={`tel:${site.contact.phoneHref}`} variant="outline">
              <Phone className="size-4" aria-hidden="true" />
              {site.contact.phone}
            </ButtonLink>
          </div>
          <p className="mt-6 text-sm text-muted">
            {site.hours[0].days} : {site.hours[0].time}
          </p>
        </Container>
      </div>
    </header>
  )
}
