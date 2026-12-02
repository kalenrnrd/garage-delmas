import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { site } from '../../config/site'
import { Button } from '../ui/Button'
import { Field, inputClass } from './Field'

type Values = {
  name: string
  phone: string
  email: string
  service: string
  message: string
  consent: boolean
  website: string // champ piège anti-spam, laissé vide par les humains
}

type Errors = Partial<Record<keyof Values, string>>

const initial: Values = { name: '', phone: '', email: '', service: '', message: '', consent: false, website: '' }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^(?:\+33\s?|0)[1-9](?:[\s.-]?\d{2}){4}$/

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Indiquez votre nom.'
  if (!v.phone.trim()) e.phone = 'Indiquez un numéro pour que nous puissions vous rappeler.'
  else if (!PHONE_RE.test(v.phone.trim())) e.phone = 'Ce numéro ne semble pas valide (ex. 06 12 34 56 78).'
  if (v.email.trim() && !EMAIL_RE.test(v.email.trim())) e.email = 'Cette adresse e-mail ne semble pas valide.'
  if (!v.service) e.service = 'Choisissez le type de prestation.'
  if (v.message.trim().length < 10) e.message = 'Décrivez votre demande en quelques mots (10 caractères minimum).'
  if (!v.consent) e.consent = 'Votre accord est nécessaire pour que nous puissions vous recontacter.'
  return e
}

type Status = 'idle' | 'sending' | 'sent' | 'error'

const selectArrow =
  "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23151719%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:14px] bg-[position:right_14px_center] bg-no-repeat pr-10"

export function ContactForm({ onOpenPrivacy }: { onOpenPrivacy: () => void }) {
  const [values, setValues] = useState<Values>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  // Après l'envoi, le focus va sur la confirmation (annoncée aux lecteurs d'écran)
  useEffect(() => {
    if (status === 'sent') successRef.current?.focus()
  }, [status])

  const update = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const key = name as keyof Values
    const next = { ...values, [key]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value } as Values
    setValues(next)
    // Revalide en direct un champ déjà quitté ou déjà en erreur
    if (touched[key] || errors[key]) setErrors((prev) => ({ ...prev, [key]: validate(next)[key] }))
  }

  const blur = (key: keyof Values) => {
    setTouched((t) => ({ ...t, [key]: true }))
    setErrors((prev) => ({ ...prev, [key]: validate(values)[key] }))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (values.website) return // robot
    const all = validate(values)
    setErrors(all)
    setTouched({ name: true, phone: true, email: true, service: true, message: true, consent: true })
    const first = (Object.keys(all) as (keyof Values)[])[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    setStatus('sending')
    try {
      const { website: _honeypot, ...payload } = values
      void _honeypot
      if (site.formEndpoint) {
        const res = await fetch(site.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!res.ok) throw new Error(String(res.status))
      } else {
        // Mode démonstration : aucun envoi réel (voir site.formEndpoint)
        await new Promise((r) => setTimeout(r, 700))
      }
      setStatus('sent')
      setValues(initial)
      setTouched({})
    } catch {
      setStatus('error')
    }
  }

  const describedBy = (k: keyof Values) => (errors[k] ? `${k}-error` : undefined)

  if (status === 'sent') {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="flex flex-col items-start bg-white p-8 focus:outline-none sm:p-10">
        <CheckCircle2 className="size-8 text-red" aria-hidden="true" strokeWidth={1.75} />
        <h3 className="mt-5 text-[1.9rem] leading-tight font-semibold uppercase">Merci, votre demande est bien envoyée</h3>
        <p className="mt-3 max-w-md text-[15.5px] leading-relaxed text-muted">
          Nous vous rappelons dans la journée ouvrée pour convenir d’un rendez-vous. Pour une urgence, appelez-nous au{' '}
          <a href={`tel:${site.contact.phoneHref}`} className="font-semibold whitespace-nowrap text-ink underline underline-offset-4">
            {site.contact.phone}
          </a>
          .
        </p>
        {!site.formEndpoint && (
          <p className="mt-4 text-[13px] text-muted">(Site de démonstration : aucun message n’a réellement été envoyé.)</p>
        )}
        <Button variant="outline" size="sm" className="mt-7" onClick={() => setStatus('idle')}>
          Envoyer une autre demande
        </Button>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate aria-labelledby="form-title" className="bg-white p-6 sm:p-9">
      <h3 id="form-title" className="text-[1.6rem] leading-tight font-semibold uppercase">
        Demande de rendez-vous
      </h3>
      <p className="mt-1.5 text-[14px] text-muted">Les champs marqués d’un * sont obligatoires.</p>

      <div className="relative mt-7 grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Nom" required error={errors.name} className="sm:col-span-2">
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={update}
            onBlur={() => blur('name')}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy('name')}
            aria-required="true"
            className={inputClass(!!errors.name)}
          />
        </Field>

        <Field id="phone" label="Téléphone" required error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={update}
            onBlur={() => blur('phone')}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy('phone')}
            aria-required="true"
            className={inputClass(!!errors.phone)}
          />
        </Field>

        <Field id="email" label="Adresse e-mail" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            onChange={update}
            onBlur={() => blur('email')}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy('email')}
            className={inputClass(!!errors.email)}
          />
        </Field>

        <Field id="service" label="Type de prestation" required error={errors.service} className="sm:col-span-2">
          <select
            id="service"
            name="service"
            value={values.service}
            onChange={update}
            onBlur={() => blur('service')}
            aria-invalid={!!errors.service}
            aria-describedby={describedBy('service')}
            aria-required="true"
            className={`${inputClass(!!errors.service)} ${selectArrow}`}
          >
            <option value="">Choisir une prestation…</option>
            {site.services.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Autre">Autre demande</option>
          </select>
        </Field>

        <Field
          id="message"
          label="Message"
          required
          error={errors.message}
          hint="Indiquez si possible la marque, le modèle et le kilométrage."
          className="sm:col-span-2"
        >
          <textarea
            id="message"
            name="message"
            rows={5}
            value={values.message}
            onChange={update}
            onBlur={() => blur('message')}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : 'message-hint'}
            aria-required="true"
            className={`${inputClass(!!errors.message)} resize-y`}
          />
        </Field>

        {/* Champ piège invisible pour les robots */}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label htmlFor="website">Ne pas remplir</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={update} />
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              checked={values.consent}
              onChange={update}
              aria-invalid={!!errors.consent}
              aria-describedby={describedBy('consent')}
              className="mt-1 size-[18px] shrink-0 accent-[#c62828]"
            />
            <label htmlFor="consent" className="text-[14px] leading-relaxed text-graphite">
              J’accepte que mes informations soient utilisées pour être recontacté au sujet de ma demande.{' '}
              <span className="text-red" aria-hidden="true">
                *
              </span>
            </label>
          </div>
          <p className="mt-1 pl-[30px] text-[13px] text-muted">
            <button type="button" onClick={onOpenPrivacy} className="underline underline-offset-4 hover:text-ink">
              Politique de confidentialité
            </button>
          </p>
          {errors.consent && (
            <p id="consent-error" className="mt-1.5 pl-[30px] text-[13px] font-medium text-red-dark">
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-6 border border-red/30 bg-red/5 p-4 text-[14px] text-red-dark">
          L’envoi n’a pas abouti. Réessayez dans un instant ou appelez-nous au{' '}
          <a href={`tel:${site.contact.phoneHref}`} className="font-semibold underline">
            {site.contact.phone}
          </a>
          .
        </p>
      )}

      <Button type="submit" disabled={status === 'sending'} className="mt-8 w-full sm:w-auto">
        {status === 'sending' ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Envoi en cours…
          </>
        ) : (
          'Envoyer ma demande'
        )}
      </Button>
    </form>
  )
}
