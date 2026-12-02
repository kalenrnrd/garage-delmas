import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { site } from './src/config/site'

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Injecte les balises SEO, Open Graph et Schema.org (AutoRepair) depuis src/config/site.ts */
function seoFromConfig(): Plugin {
  const c = site.contact
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: site.legalName,
    description: site.seo.description,
    url: site.url,
    telephone: c.phoneHref,
    email: c.email,
    image: site.seo.ogImage,
    priceRange: '€€',
    address: {
      '@type': 'PostalAddress',
      streetAddress: c.street,
      addressLocality: c.city,
      postalCode: c.postalCode,
      addressRegion: c.region,
      addressCountry: c.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: c.geo.lat, longitude: c.geo.lng },
    openingHours: site.hours.flatMap((h) => (h.schema ? h.schema.split(', ') : [])),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Prestations',
      itemListElement: site.services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.text },
      })),
    },
  }
  const vars: Record<string, string> = {
    '%TITLE%': escapeHtml(site.seo.title),
    '%DESCRIPTION%': escapeHtml(site.seo.description),
    '%URL%': escapeHtml(site.url + '/'),
    '%OG_IMAGE%': escapeHtml(site.seo.ogImage),
    '%LOCALE%': site.seo.locale,
    '%SITE_NAME%': escapeHtml(site.name),
    '%HERO_IMAGE%': escapeHtml(site.hero.image),
    '%JSON_LD%': JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
  }
  return {
    name: 'seo-from-config',
    transformIndexHtml(html) {
      return Object.entries(vars).reduce((acc, [k, v]) => acc.split(k).join(v), html)
    },
  }
}

export default defineConfig({
  // Sur GitHub Pages, le site est servi sous /<nom-du-repo>/ (défini par le workflow)
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss(), seoFromConfig()],
})
