import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { fullAddress, site } from '../../config/site'

export type LegalKind = 'mentions' | 'confidentialite'

type Props = { kind: LegalKind | null; onClose: () => void }

/** Mentions légales et politique de confidentialité dans un <dialog> natif accessible. */
export function LegalDialog({ kind, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (kind && !d.open) d.showModal()
    if (!kind && d.open) d.close()
  }, [kind])

  const l = site.legal
  const c = site.contact
  const title = kind === 'confidentialite' ? 'Politique de confidentialité' : 'Mentions légales'

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="legal-title"
      className="m-auto max-h-[85vh] w-[min(42rem,calc(100%-2rem))] bg-paper p-0 text-ink shadow-2xl"
    >
      <div className="sticky top-0 flex items-center justify-between border-b border-line bg-paper px-6 py-4">
        <h2 id="legal-title" className="text-2xl font-semibold uppercase">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="grid size-9 place-items-center text-muted hover:bg-stone hover:text-ink"
          aria-label="Fermer"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="space-y-5 px-6 py-6 text-[15px] leading-relaxed text-graphite [&_h3]:font-sans [&_h3]:text-[15px] [&_h3]:font-semibold [&_h3]:tracking-normal [&_h3]:text-ink">
        {kind === 'confidentialite' ? (
          <>
            <section>
              <h3>Données collectées</h3>
              <p>
                Via le formulaire de contact : nom, téléphone, adresse e-mail, type de prestation et message. Ces
                informations servent uniquement à répondre à votre demande et à organiser votre rendez-vous.
              </p>
            </section>
            <section>
              <h3>Durée de conservation</h3>
              <p>Les demandes sont conservées trois ans au maximum après le dernier contact, puis supprimées.</p>
            </section>
            <section>
              <h3>Cookies</h3>
              <p>
                Ce site n’utilise aucun cookie de mesure d’audience. La carte Google Maps n’est chargée que si vous
                cliquez sur « Afficher la carte ».
              </p>
            </section>
            <section>
              <h3>Vos droits</h3>
              <p>
                Vous pouvez demander l’accès, la rectification ou la suppression de vos données en écrivant à{' '}
                <a className="underline underline-offset-4" href={`mailto:${c.email}`}>
                  {c.email}
                </a>
                . Vous pouvez aussi adresser une réclamation à la CNIL.
              </p>
            </section>
          </>
        ) : (
          <>
            <section>
              <h3>Éditeur du site</h3>
              <p>
                {l.publisher}
                <br />
                SIRET : {l.siret}
                <br />
                {fullAddress}
                <br />
                {c.phone} · {c.email}
                <br />
                Directeur de la publication : {l.director}
              </p>
            </section>
            <section>
              <h3>Hébergement</h3>
              <p>{l.host}</p>
            </section>
            <section>
              <h3>Crédits photos</h3>
              <p>Photographies : Unsplash (licence Unsplash).</p>
            </section>
          </>
        )}
        {site.isFictional && (
          <p className="border border-dashed border-line p-3 text-[13px] text-muted">
            Site de démonstration : l’entreprise, les personnes et les coordonnées présentées sont fictives.
          </p>
        )}
      </div>
    </dialog>
  )
}
