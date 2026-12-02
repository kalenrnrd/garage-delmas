import { MapPin } from 'lucide-react'
import { site } from '../../config/site'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

export function About() {
  const a = site.about
  return (
    <section id="garage" aria-labelledby="garage-title" className="pt-28 pb-20 lg:pt-36 lg:pb-28">
      <Container>
        {/* Présentation */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader id="garage-title" kicker="Notre garage" title="Un garage indépendant au cœur de Gerland" />
            <div className="mt-6 space-y-4 text-[16.5px] leading-relaxed text-graphite">
              {a.paragraphs.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <p className="mt-8 flex items-start gap-3 border-t border-line pt-6 text-[15px] text-muted">
              <MapPin className="mt-0.5 size-4 shrink-0 text-red" aria-hidden="true" />
              <span>
                {site.contact.street}, {site.contact.postalCode} {site.contact.city}
                <br />
                {site.contact.access}
              </span>
            </p>
          </div>
          <figure className="lg:col-span-7">
            <img
              src={a.image}
              alt={a.imageAlt}
              loading="lazy"
              decoding="async"
              width={1400}
              height={1000}
              className="aspect-[7/5] w-full object-cover"
            />
            <figcaption className="mt-3 text-[13px] text-muted">L’atelier, rue des Forgerons.</figcaption>
          </figure>
        </div>

        {/* Équipe */}
        <div className="mt-20 grid gap-10 border-t border-line pt-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h3 className="text-[1.9rem] leading-tight font-semibold uppercase">L’équipe</h3>
            <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
              Une petite équipe, ce qui veut dire que vous savez toujours à qui vous parlez.
            </p>
            <img
              src={site.teamImage}
              alt={site.teamImageAlt}
              loading="lazy"
              decoding="async"
              width={1000}
              height={1100}
              className="mt-8 hidden aspect-[10/11] w-full object-cover lg:block"
            />
          </div>
          <ul className="divide-y divide-line self-start border-y border-line lg:col-span-8">
            {site.team.map((m) => (
              <li key={m.name} className="grid gap-2 py-7 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-8">
                <div>
                  <p className="font-display text-2xl leading-tight font-semibold tracking-wide uppercase">{m.name}</p>
                  <p className="mt-1 text-[13.5px] font-semibold text-red">{m.role}</p>
                </div>
                <p className="text-[15.5px] leading-relaxed text-graphite sm:pt-1">{m.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
