import type { CSSProperties } from 'react'
import { site } from '../../config/site'
import { useReveal } from '../../hooks/useReveal'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

/** Section asymétrique : photo à gauche débordant sur la bande sombre, arguments à droite. */
export function WhyUs() {
  const ref = useReveal<HTMLOListElement>()
  const w = site.whyUs
  return (
    <section aria-labelledby="pourquoi-title" className="bg-graphite py-20 text-white lg:py-0">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5 lg:-my-12">
          <img
            src={w.image}
            alt={w.imageAlt}
            loading="lazy"
            decoding="async"
            width={1200}
            height={1500}
            className="aspect-[4/5] w-full object-cover lg:h-full lg:min-h-[640px]"
          />
          <span className="absolute -bottom-3 left-6 h-1.5 w-24 bg-red" aria-hidden="true" />
        </div>

        <div className="lg:col-span-7 lg:py-24">
          <SectionHeader id="pourquoi-title" tone="dark" kicker="Pourquoi nous choisir" title="Un garage de quartier, exigeant sur le travail bien fait" />
          <ol ref={ref} className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {w.points.map((p, i) => (
              <li key={p.title} data-reveal style={{ '--i': i } as CSSProperties} className="border-t border-white/15 pt-5">
                <h3 className="text-xl font-semibold tracking-wide text-white uppercase">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/65">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
