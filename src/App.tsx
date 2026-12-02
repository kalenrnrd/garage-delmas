import { useState } from 'react'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { LegalDialog, type LegalKind } from './components/layout/LegalDialog'
import { MobileCallBar } from './components/layout/MobileCallBar'
import { Hero } from './components/sections/Hero'
import { Services } from './components/sections/Services'
import { WhyUs } from './components/sections/WhyUs'
import { About } from './components/sections/About'
import { Gallery } from './components/sections/Gallery'
import { Reviews } from './components/sections/Reviews'
import { Contact } from './components/sections/Contact'

export default function App() {
  const [legal, setLegal] = useState<LegalKind | null>(null)

  return (
    <>
      <a
        href="#contenu"
        className="sr-only z-50 bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu">
        <Hero />
        <Services />
        <WhyUs />
        <About />
        <Gallery />
        <Reviews />
        <Contact onOpenPrivacy={() => setLegal('confidentialite')} />
      </main>
      <Footer onOpenLegal={setLegal} />
      <MobileCallBar />
      <LegalDialog kind={legal} onClose={() => setLegal(null)} />
    </>
  )
}
