import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { site } from '../../config/site'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

export function Gallery() {
  const items = site.gallery
  const [index, setIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (index !== null && !d.open) d.showModal()
    if (index === null && d.open) d.close()
  }, [index])

  const go = (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + items.length) % items.length))
  const current = index !== null ? items[index] : null

  return (
    <section id="realisations" aria-labelledby="realisations-title" className="bg-stone py-20 lg:py-28">
      <Container>
        <SectionHeader
          id="realisations-title"
          kicker="Nos réalisations"
          title="À l’atelier, au quotidien"
          intro="Quelques images de l’atelier et des interventions réalisées sur les véhicules de nos clients."
        />

        <ul className="mt-12 grid grid-flow-dense grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {items.map((g, i) => (
            <li key={g.src} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group relative block size-full overflow-hidden bg-ink text-left"
                aria-label={`Agrandir la photo : ${g.caption}`}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  decoding="async"
                  width={900}
                  height={700}
                  className="aspect-[9/7] size-full object-cover transition-[transform,opacity] duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-85"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-1 bg-linear-to-t from-ink/85 to-transparent p-4 pt-10 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <span className="block text-[11px] font-semibold tracking-[0.1em] text-white/70 uppercase">{g.category}</span>
                  <span className="mt-0.5 block text-[14.5px] font-medium text-white">{g.caption}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Container>

      {/* Visionneuse */}
      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialogRef.current && setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1)
          if (e.key === 'ArrowLeft') go(-1)
        }}
        aria-label="Visionneuse de photos"
        className="m-auto max-h-none max-w-none bg-transparent p-0"
      >
        {current && (
          <figure className="relative w-[min(1100px,92vw)]">
            <img
              src={current.src.replace(/w=\d+&h=\d+/, 'w=1600&h=1100')}
              alt={current.alt}
              width={1600}
              height={1100}
              className="max-h-[80vh] w-full bg-ink object-contain"
            />
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-white">
              <span>
                <span className="block text-[11px] font-semibold tracking-[0.1em] text-white/60 uppercase">{current.category}</span>
                <span className="text-[15px]">{current.caption}</span>
              </span>
              <span className="text-[13px] text-white/60 tabular-nums">
                {(index ?? 0) + 1} / {items.length}
              </span>
            </figcaption>
            <div className="absolute top-3 right-3 flex gap-2">
              <button type="button" onClick={() => go(-1)} className="grid size-10 place-items-center bg-ink/80 text-white hover:bg-ink" aria-label="Photo précédente">
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(1)} className="grid size-10 place-items-center bg-ink/80 text-white hover:bg-ink" aria-label="Photo suivante">
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => setIndex(null)} className="grid size-10 place-items-center bg-red text-white hover:bg-red-dark" aria-label="Fermer la visionneuse">
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
          </figure>
        )}
      </dialog>
    </section>
  )
}
