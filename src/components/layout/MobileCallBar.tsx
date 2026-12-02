import { useEffect, useState } from 'react'
import { Phone } from 'lucide-react'
import { site } from '../../config/site'

/** Barre d'action fixe sur mobile, affichée après le premier écran. */
export function MobileCallBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById('contact')
      const nearContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.6 : false
      setVisible(window.scrollY > window.innerHeight * 0.8 && !nearContact)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper p-3 transition-transform duration-300 sm:hidden ${
        visible ? 'translate-y-0' : 'pointer-events-none translate-y-full'
      }`}
      aria-hidden={!visible}
    >
      <div className="grid grid-cols-2 gap-2">
        <a
          href={`tel:${site.contact.phoneHref}`}
          tabIndex={visible ? 0 : -1}
          className="inline-flex h-11 items-center justify-center gap-2 bg-ink text-[15px] font-semibold text-white"
        >
          <Phone className="size-4" aria-hidden="true" />
          Appeler
        </a>
        <a
          href="#contact"
          tabIndex={visible ? 0 : -1}
          className="inline-flex h-11 items-center justify-center bg-red text-[15px] font-semibold text-white"
        >
          Rendez-vous
        </a>
      </div>
    </div>
  )
}
