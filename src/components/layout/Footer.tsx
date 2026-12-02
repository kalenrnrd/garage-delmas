import { navLinks, site } from '../../config/site'
import { Container } from '../ui/Container'
import { Logo } from './Logo'
import type { LegalKind } from './LegalDialog'

export function Footer({ onOpenLegal }: { onOpenLegal: (k: LegalKind) => void }) {
  const c = site.contact
  const label = 'font-sans text-[12px] font-semibold tracking-[0.1em] text-white/45 uppercase'
  return (
    <footer className="bg-ink pt-16 pb-28 text-white sm:pb-10">
      <Container>
        <div className="grid gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-[14.5px] leading-relaxed text-white/60">
              Garage automobile indépendant. Entretien, réparation et diagnostic toutes marques à {c.district}.
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className={label}>Navigation</p>
            <ul className="mt-4 grid gap-2.5 text-[14.5px]">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link-underline text-white/80 hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className={label}>Coordonnées</p>
            <address className="mt-4 grid gap-2.5 text-[14.5px] not-italic">
              <span className="text-white/80">
                {c.street}
                <br />
                {c.postalCode} {c.city}
              </span>
              <a href={`tel:${c.phoneHref}`} className="link-underline w-fit font-semibold text-white">
                {c.phone}
              </a>
              <a href={`mailto:${c.email}`} className="link-underline w-fit break-all text-white/80 hover:text-white">
                {c.email}
              </a>
            </address>
          </div>

          <div className="lg:col-span-3">
            <p className={label}>Horaires</p>
            <ul className="mt-4 grid gap-2.5 text-[14.5px]">
              {site.hours.map((h) => (
                <li key={h.days}>
                  <span className="text-white/80">{h.days}</span>
                  <br />
                  <span className="text-white/55">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-[13px] text-white/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}
            {site.isFictional && ' · Site de démonstration, entreprise fictive'}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <button type="button" onClick={() => onOpenLegal('mentions')} className="link-underline hover:text-white">
                Mentions légales
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenLegal('confidentialite')} className="link-underline hover:text-white">
                Politique de confidentialité
              </button>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  )
}
