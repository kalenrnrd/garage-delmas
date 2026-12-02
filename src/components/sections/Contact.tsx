import { useState } from 'react'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { fullAddress, site } from '../../config/site'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'
import { ContactForm } from '../forms/ContactForm'

/** Carte Google Maps chargée seulement au clic (performance et vie privée). */
function MapEmbed() {
  const [load, setLoad] = useState(false)
  const q = encodeURIComponent(`${site.contact.geo.lat},${site.contact.geo.lng}`)
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-stone">
      {load ? (
        <iframe
          title={`Plan d’accès au ${site.name}`}
          src={`https://www.google.com/maps?q=${q}&z=15&output=embed`}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] bg-[size:32px_32px] p-6 text-center">
          <div>
            <MapPin className="mx-auto size-7 text-red" aria-hidden="true" strokeWidth={1.75} />
            <p className="mt-3 text-[15px] font-semibold">{fullAddress}</p>
            <button
              type="button"
              onClick={() => setLoad(true)}
              className="mt-4 bg-ink px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-graphite"
            >
              Afficher la carte
            </button>
            <p className="mt-2 text-[12px] text-muted">La carte est fournie par Google Maps.</p>
          </div>
        </div>
      )}
    </div>
  )
}

export function Contact({ onOpenPrivacy }: { onOpenPrivacy: () => void }) {
  const c = site.contact
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-stone py-20 lg:py-28">
      <Container>
        <SectionHeader
          id="contact-title"
          kicker="Contact"
          title="Prendre rendez-vous"
          intro="Appelez-nous ou envoyez votre demande : nous vous rappelons pour fixer un créneau et vous donner une estimation."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-8 lg:col-span-5">
            <a href={`tel:${c.phoneHref}`} className="group block bg-ink p-6 text-white sm:p-7">
              <span className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.08em] text-white/60 uppercase">
                <Phone className="size-4 text-red" aria-hidden="true" />
                Par téléphone
              </span>
              <span className="mt-2 block font-display text-[2.2rem] leading-none font-semibold tracking-wide">
                {c.phone}
              </span>
              <span className="mt-2 block text-[14px] text-white/60 group-hover:text-white">Appuyez pour appeler</span>
            </a>

            <dl className="divide-y divide-line border-y border-line text-[15px]">
              <div className="flex gap-4 py-5">
                <dt className="sr-only">Adresse</dt>
                <MapPin className="mt-0.5 size-5 shrink-0 text-red" aria-hidden="true" strokeWidth={1.75} />
                <dd>
                  <address className="not-italic">
                    <span className="font-semibold">{site.legalName}</span>
                    <br />
                    {c.street}
                    <br />
                    {c.postalCode} {c.city}
                  </address>
                  <span className="mt-1 block text-[14px] text-muted">{c.access}</span>
                </dd>
              </div>
              <div className="flex gap-4 py-5">
                <dt className="sr-only">E-mail</dt>
                <Mail className="mt-0.5 size-5 shrink-0 text-red" aria-hidden="true" strokeWidth={1.75} />
                <dd>
                  <a href={`mailto:${c.email}`} className="link-underline font-medium break-all">
                    {c.email}
                  </a>
                </dd>
              </div>
              <div className="flex gap-4 py-5">
                <dt className="sr-only">Horaires d’ouverture</dt>
                <Clock className="mt-0.5 size-5 shrink-0 text-red" aria-hidden="true" strokeWidth={1.75} />
                <dd className="w-full">
                  <table className="w-full text-left">
                    <caption className="sr-only">Horaires d’ouverture</caption>
                    <tbody>
                      {site.hours.map((h) => (
                        <tr key={h.days}>
                          <th scope="row" className="py-0.5 pr-4 font-medium whitespace-nowrap">
                            {h.days}
                          </th>
                          <td className={`py-0.5 ${h.time === 'Fermé' ? 'text-muted' : ''}`}>{h.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </dd>
              </div>
            </dl>

            <MapEmbed />
          </div>

          <div className="lg:col-span-7">
            <ContactForm onOpenPrivacy={onOpenPrivacy} />
          </div>
        </div>
      </Container>
    </section>
  )
}
