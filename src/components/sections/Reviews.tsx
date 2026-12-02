import { Quote } from 'lucide-react'
import { site } from '../../config/site'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

/**
 * Avis clients. N'affiche que de vrais avis (config → reviews).
 * Sans avis, trois emplacements sobres indiquent où ils apparaîtront.
 */
export function Reviews() {
  const reviews = site.reviews
  return (
    <section id="avis" aria-labelledby="avis-title" className="py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader id="avis-title" kicker="Avis clients" title="Ils nous confient leur véhicule" />
          {site.googleReviewsUrl && (
            <a href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="link-underline w-fit text-[15px] font-semibold">
              Voir tous les avis sur Google
            </a>
          )}
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.length
            ? reviews.map((r) => (
                <li key={r.author} className="border-t-2 border-ink pt-6">
                  <figure>
                    <Quote className="size-5 text-red" aria-hidden="true" />
                    <blockquote className="mt-4 text-[16px] leading-relaxed text-graphite">{r.text}</blockquote>
                    <figcaption className="mt-5 text-[14px] font-semibold">
                      {r.author}
                      {r.sourceUrl && (
                        <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="ml-2 font-normal text-muted underline underline-offset-4">
                          Avis d’origine
                        </a>
                      )}
                    </figcaption>
                  </figure>
                </li>
              ))
            : [0, 1, 2].map((i) => (
                <li key={i} className="border-t-2 border-line pt-6" aria-hidden={i > 0 ? 'true' : undefined}>
                  <Quote className="size-5 text-line" aria-hidden="true" />
                  {i === 0 ? (
                    <p className="mt-4 text-[15px] leading-relaxed text-muted">
                      Emplacement réservé aux avis de nos clients. Les avis publiés ici proviendront de notre fiche
                      Google, avec l’accord de leurs auteurs.
                    </p>
                  ) : (
                    <div className="mt-5 space-y-2.5">
                      <div className="h-2 w-full bg-stone" />
                      <div className="h-2 w-5/6 bg-stone" />
                      <div className="h-2 w-2/3 bg-stone" />
                    </div>
                  )}
                </li>
              ))}
        </ul>
      </Container>
    </section>
  )
}
