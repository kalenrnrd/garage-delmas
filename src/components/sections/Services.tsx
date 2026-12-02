import { useState } from 'react'
import {
  BatteryCharging,
  ClipboardCheck,
  Cog,
  Cpu,
  Disc3,
  Droplet,
  Plus,
  Minus,
  CircleDot,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { site, type Service } from '../../config/site'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

const icons: Record<Service['icon'], LucideIcon> = {
  wrench: Wrench,
  droplet: Droplet,
  cpu: Cpu,
  disc: Disc3,
  circle: CircleDot,
  cog: Cog,
  battery: BatteryCharging,
  clipboard: ClipboardCheck,
}

function ServiceItem({ s }: { s: Service }) {
  const [open, setOpen] = useState(false)
  const Icon = icons[s.icon]
  const panelId = `prestation-${s.id}`
  return (
    <li className="group relative flex flex-col bg-white p-7 transition-colors hover:bg-[#fbfbf9]">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100"
      />
      <Icon className="size-7 text-ink" aria-hidden="true" strokeWidth={1.5} />
      <h3 className="mt-6 text-[1.35rem] leading-tight font-semibold tracking-wide uppercase">{s.title}</h3>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{s.text}</p>

      <div id={panelId} hidden={!open} className="mt-4 border-t border-line pt-4 text-[14.5px] leading-relaxed text-graphite">
        {s.details}
      </div>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="mt-5 inline-flex w-fit items-center gap-2 text-[14px] font-semibold text-ink hover:text-red"
      >
        {open ? <Minus className="size-4 text-red" aria-hidden="true" /> : <Plus className="size-4 text-red" aria-hidden="true" />}
        {open ? 'Réduire' : 'En savoir plus'}
        <span className="sr-only"> : {s.title}</span>
      </button>
    </li>
  )
}

export function Services() {
  return (
    <section id="prestations" aria-labelledby="prestations-title" className="py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            id="prestations-title"
            kicker="Nos prestations"
            title="Entretien et réparation, toutes marques"
            intro="De la vidange au diagnostic électronique, nous assurons l’ensemble de l’entretien courant et des réparations mécaniques de votre véhicule."
          />
          <a
            href="#contact"
            className="link-underline w-fit pb-0.5 text-[15px] font-semibold text-ink"
          >
            Demander un devis gratuit
          </a>
        </div>

        <ul className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {site.services.map((s) => (
            <ServiceItem key={s.id} s={s} />
          ))}
        </ul>
      </Container>
    </section>
  )
}
