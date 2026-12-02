import { site } from '../../config/site'

/** Logo typographique du garage. */
export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const light = tone === 'light'
  return (
    <a href="#accueil" className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap" aria-label={`${site.name}, retour à l’accueil`}>
      <span
        aria-hidden="true"
        className={`grid size-9 place-items-center border-2 font-display text-lg leading-none font-bold ${
          light ? 'border-white text-white' : 'border-ink text-ink'
        }`}
      >
        D
      </span>
      <span className="leading-none">
        <span className={`block font-display text-[19px] font-bold tracking-[0.06em] uppercase ${light ? 'text-white' : 'text-ink'}`}>
          {site.name}
        </span>
        <span className={`mt-1 block text-[10.5px] font-medium tracking-[0.14em] uppercase ${light ? 'text-white/60' : 'text-muted'}`}>
          Automobiles · Lyon
        </span>
      </span>
    </a>
  )
}
