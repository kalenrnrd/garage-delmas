# Garage Delmas : site vitrine de démonstration

Site vitrine d'un **garage automobile fictif**, réalisé en React 19, TypeScript, Tailwind CSS 4 et Lucide React (build Vite).

## Commandes

```powershell
npm install
npm run dev       # développement : http://localhost:5173
npm run build     # vérification TypeScript + build de production dans dist/
npm run preview   # aperçu du build : http://localhost:4173
```

## Données fictives

Toutes les informations sont inventées et centralisées dans **`src/config/site.ts`** :

- Nom : Garage Delmas / Garage Delmas Automobiles
- Adresse : 14 rue des Forgerons, 69007 Lyon
- Téléphone : 04 65 71 28 40 (plage réservée par l'ARCEP aux œuvres de fiction, attribuée à personne)
- E-mail : contact@garage-delmas-lyon.fr
- Équipe : Julien Delmas, Karim Benali, Sophie Marchand
- SIRET, capital, hébergeur : fictifs

Le pied de page et les mentions légales signalent discrètement que l'entreprise est fictive (`isFictional: true`).
Les avis clients sont volontairement laissés vides (emplacements prévus) : aucun faux avis n'est affiché.

## Adapter à un vrai garage

1. Remplacer les valeurs de `src/config/site.ts` et passer `isFictional` à `false`.
2. Brancher le formulaire : renseigner `formEndpoint` (Formspree, Getform ou votre API, POST JSON). Vide = démonstration, sans envoi réel.
3. Ajouter les vrais avis dans `reviews` et le lien `googleReviewsUrl`.
4. Remplacer les photos Unsplash par celles du garage.

Les balises title, meta description, Open Graph et les données Schema.org `AutoRepair` sont générées depuis la config au build (`vite.config.ts`).

## Structure

```
src/
  config/site.ts        toutes les données modifiables
  components/
    layout/             Header, Logo, Footer, LegalDialog, MobileCallBar
    sections/           Hero, Services, WhyUs, About, Gallery, Reviews, Contact
    forms/              ContactForm, Field
    ui/                 Container, Button, SectionHeader
  hooks/                useReveal, useActiveSection
```
