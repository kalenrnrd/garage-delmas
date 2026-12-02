import type { CSSProperties } from 'react'
import { Gauge, ShieldCheck, MessagesSquare } from 'lucide-react'
import { site } from '../../config/site'
import { Container } from '../ui/Container'
import { ButtonLink } from '../ui/Button'

const delay = (i: number) => ({ '--i': i }) as CSSProperties

const assurances = [
  { icon: Gauge, title: 'Expertise automobile', text: 'Toutes marques, essence, diesel et hybride' },
  { icon: ShieldCheck, title: 'Travail soigné', text: 'Devis écrit avant toute intervention' },
  { icon: MessagesSquare, title: 'Conseils personnalisés', text: 'Des explications claires, sans jargon' },
]

export function Hero() {
  return (
    <section id="accueil" aria-labelledby="hero-title" className="relative isolate bg-ink">
      <img
        src={site.hero.image}
        alt={site.hero.imageAlt}
        width={2000}
        height={1333}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-10 size-full object-cover object-[72%_center] lg:object-center"
      />
      {/* Voile sombre pour la lisibilité, plus dense à gauche où se trouve le texte */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/90 via-ink/70 to-ink/35" aria-hidden="true" />

      <Container className="flex min-h-[560px] flex-col justify-center py-20 sm:min-h-[620px] lg:min-h-[660px]">
        <p className="hero-in flex items-center gap-3 text-[13px] font-semibold tracking-[0.1em] text-white/75 uppercase" style={delay(0)}>
          <span className="h-px w-8 bg-red" aria-hidden="true" />
          Garage indépendant · {site.contact.district}
        </p>
        <h1
          id="hero-title"
          className="hero-in mt-5 max-w-2xl text-[2.9rem] leading-[0.98] font-semibold text-white uppercase sm:text-[3.8rem] lg:text-[4.4rem]"
          style={delay(1)}
        >
          Votre voiture entre de bonnes mains.
        </h1>
        <p className="hero-in mt-6 max-w-xl text-[17px] leading-relaxed text-white/80 sm:text-lg" style={delay(2)}>
          Entretien, réparation et diagnostic automobile. Notre équipe prend soin de votre véhicule avec sérieux et
          professionnalisme.
        </p>
        <div className="hero-in mt-9 flex flex-col gap-3 sm:flex-row" style={delay(3)}>
          <ButtonLink href="#prestations">Découvrir nos prestations</ButtonLink>
          <ButtonLink href="#contact" variant="outline-light">
            Nous contacter
          </ButtonLink>
        </div>
      </Container>

      {/* Bandeau de réassurance */}
      <div className="border-t border-white/10 bg-ink/85 backdrop-blur-[2px]">
        <Container>
          <ul className="grid divide-white/10 sm:grid-cols-3 sm:divide-x">
            {assurances.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                className={`hero-in flex items-start gap-4 py-5 sm:px-6 sm:first:pl-0 ${i > 0 ? 'border-t border-white/10 sm:border-t-0' : ''}`}
                style={delay(4 + i)}
              >
                <Icon className="mt-0.5 size-5 shrink-0 text-red" aria-hidden="true" strokeWidth={1.75} />
                <span>
                  <span className="block font-display text-lg leading-tight font-semibold tracking-wide text-white uppercase">
                    {title}
                  </span>
                  <span className="mt-0.5 block text-[14px] text-white/60">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  )
}
