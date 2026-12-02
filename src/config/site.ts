/**
 * CONFIGURATION CENTRALE DU SITE
 * ------------------------------------------------------------------
 * Toutes les informations modifiables sont ici : identité, coordonnées,
 * horaires, prestations, équipe, galerie, avis, mentions légales, SEO.
 *
 * IMPORTANT : ce garage est FICTIF. Nom, adresse, téléphone, e-mail,
 * équipe et SIRET sont inventés pour la démonstration.
 * Le numéro de téléphone appartient à la plage que l'ARCEP réserve aux
 * œuvres de fiction (04 65 71 xx xx) : il n'est attribué à personne.
 * Pour adapter le site à un vrai garage, remplacez ces valeurs
 * et passez `isFictional` à false.
 */

export type Service = {
  id: string
  icon: 'wrench' | 'droplet' | 'cpu' | 'disc' | 'circle' | 'cog' | 'battery' | 'clipboard'
  title: string
  text: string
  details: string
}

export type TeamMember = {
  name: string
  role: string
  text: string
}

export type GalleryItem = {
  src: string
  alt: string
  caption: string
  category: 'Véhicules entretenus' | 'Interventions' | 'Atelier' | 'Équipe au travail'
}

export type Review = {
  author: string
  text: string
  /** Lien vers l'avis d'origine (Google, etc.) */
  sourceUrl?: string
}

const img = (id: string, w = 1200, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=70`

export const site = {
  /** Affiche une mention discrète « entreprise fictive » dans le pied de page. */
  isFictional: true,

  name: 'Garage Delmas',
  legalName: 'Garage Delmas Automobiles',
  tagline: 'Entretien et réparation automobile à Lyon 7e',
  url: 'https://www.garage-delmas-lyon.fr',

  contact: {
    phone: '04 65 71 28 40',
    phoneHref: '+33465712840',
    email: 'contact@garage-delmas-lyon.fr',
    street: '14 rue des Forgerons',
    postalCode: '69007',
    city: 'Lyon',
    region: 'Auvergne-Rhône-Alpes',
    country: 'FR',
    district: 'Gerland, Lyon 7e',
    /** Coordonnées approximatives (quartier de Gerland), pour la carte et Schema.org */
    geo: { lat: 45.7326, lng: 4.8343 },
    access: 'Métro B, station Debourg · Stationnement clients devant l’atelier',
  },

  hours: [
    { days: 'Lundi – vendredi', time: '8 h – 12 h · 13 h 30 – 18 h 30', schema: 'Mo-Fr 08:00-12:00, Mo-Fr 13:30-18:30' },
    { days: 'Samedi', time: '8 h 30 – 12 h', schema: 'Sa 08:30-12:00' },
    { days: 'Dimanche', time: 'Fermé', schema: '' },
  ],

  /** Laisser vide : formulaire en mode démonstration (aucun envoi réel). */
  formEndpoint: '',

  seo: {
    title: 'Garage Delmas | Garage automobile à Lyon 7e : entretien, réparation, diagnostic',
    description:
      'Garage automobile indépendant à Lyon 7e (Gerland). Entretien, vidange, freinage, pneumatiques, diagnostic électronique et préparation au contrôle technique. Prise de rendez-vous par téléphone ou en ligne.',
    ogImage: img('1727893119356-1702fe921cf9', 1200, 630),
    locale: 'fr_FR',
  },

  hero: {
    image: img('1727893119356-1702fe921cf9', 2000),
    imageAlt: 'Atelier du garage avec plusieurs voitures en cours d’entretien',
  },

  services: [
    {
      id: 'entretien',
      icon: 'wrench',
      title: 'Entretien automobile',
      text: 'Révision selon le carnet du constructeur, sans perte de garantie.',
      details:
        'Contrôle des points de sécurité, niveaux, filtres et courroies selon le programme d’entretien de votre véhicule. Le carnet est tamponné à chaque passage.',
    },
    {
      id: 'vidange',
      icon: 'droplet',
      title: 'Vidange et filtres',
      text: 'Huile adaptée à votre moteur, filtres à huile, à air, à habitacle et à carburant.',
      details:
        'Nous utilisons une huile conforme aux normes de votre constructeur. Les filtres sont remplacés selon leur état et le kilométrage.',
    },
    {
      id: 'diagnostic',
      icon: 'cpu',
      title: 'Diagnostic électronique',
      text: 'Lecture des codes défaut et recherche de panne sur l’ensemble des calculateurs.',
      details:
        'Un voyant allumé au tableau de bord ? Nous identifions la cause avant toute intervention et vous expliquons ce qui doit être réparé, et ce qui peut attendre.',
    },
    {
      id: 'freinage',
      icon: 'disc',
      title: 'Freinage',
      text: 'Plaquettes, disques, liquide de frein et contrôle du circuit.',
      details:
        'Contrôle de l’usure à chaque passage. Remplacement des plaquettes et disques par paire, purge du liquide de frein et essai sur route après intervention.',
    },
    {
      id: 'pneumatiques',
      icon: 'circle',
      title: 'Pneumatiques',
      text: 'Montage, équilibrage, réparation de crevaison et géométrie.',
      details:
        'Pneus été, hiver ou toutes saisons, toutes marques. Montage et équilibrage sur place, contrôle de la pression et du parallélisme.',
    },
    {
      id: 'mecanique',
      icon: 'cog',
      title: 'Réparation mécanique',
      text: 'Embrayage, distribution, échappement, suspension et direction.',
      details:
        'Toutes les interventions mécaniques courantes, toutes marques. Un devis écrit vous est remis avant les travaux et rien n’est engagé sans votre accord.',
    },
    {
      id: 'batterie',
      icon: 'battery',
      title: 'Batterie et démarrage',
      text: 'Test de batterie, alternateur et démarreur, remplacement rapide.',
      details:
        'Test de charge de la batterie et du circuit de démarrage. Si un remplacement est nécessaire, il est généralement réalisé dans la journée.',
    },
    {
      id: 'controle-technique',
      icon: 'clipboard',
      title: 'Préparation au contrôle technique',
      text: 'Pré-contrôle et réparations avant ou après la visite.',
      details:
        'Nous vérifions les points contrôlés pour éviter une contre-visite, et réalisons les réparations demandées si votre véhicule doit y retourner.',
    },
  ] satisfies Service[],

  whyUs: {
    image: img('1615906655593-ad0386982a0f', 1200, 1500),
    imageAlt: 'Mécanicien penché sur le moteur d’une voiture, capot ouvert',
    points: [
      {
        title: 'Un accueil personnalisé',
        text: 'Vous êtes reçu par la personne qui connaît votre véhicule. Nous prenons le temps d’écouter ce que vous avez constaté.',
      },
      {
        title: 'Des interventions réalisées avec soin',
        text: 'Protections de sièges et de volant, atelier rangé, pièces remplacées conservées si vous souhaitez les voir.',
      },
      {
        title: 'Des explications claires',
        text: 'Un devis écrit avant les travaux, et des explications simples sur ce qui a été fait et pourquoi.',
      },
      {
        title: 'Une attention à chaque véhicule',
        text: 'Citadine, utilitaire ou familiale : chaque voiture est traitée avec la même rigueur, quel que soit son âge.',
      },
    ],
  },

  about: {
    image: img('1676018366904-c083ed678e60', 1400, 1000),
    imageAlt: 'Vue de l’atelier avec un pont élévateur et l’établi',
    paragraphs: [
      'Le Garage Delmas est un garage indépendant installé dans le quartier de Gerland. Nous entretenons et réparons les véhicules de toutes marques, pour les particuliers comme pour les artisans du quartier.',
      'Notre façon de travailler est simple : établir un diagnostic juste, vous dire clairement ce qui doit être fait, et rendre votre voiture à l’heure annoncée. Quand une réparation peut attendre, nous vous le disons aussi.',
    ],
  },

  team: [
    {
      name: 'Julien Delmas',
      role: 'Gérant et mécanicien',
      text: 'Il reçoit les clients, établit les devis et intervient à l’atelier.',
    },
    {
      name: 'Karim Benali',
      role: 'Mécanicien, diagnostic électronique',
      text: 'Il s’occupe des recherches de panne et des interventions électroniques.',
    },
    {
      name: 'Sophie Marchand',
      role: 'Accueil et rendez-vous',
      text: 'Elle organise le planning de l’atelier et répond à vos appels.',
    },
  ] satisfies TeamMember[],
  teamImage: img('1625047509248-ec889cbff17f', 1000, 1100),
  teamImageAlt: 'Mécanicien de l’équipe inspectant le moteur d’une voiture',

  gallery: [
    { src: img('1723099971299-3789db53604c', 900, 700), alt: 'Voiture levée sur un pont élévateur', caption: 'Véhicule sur pont pour contrôle du soubassement', category: 'Véhicules entretenus' },
    { src: img('1771340742493-52fbd5476ccb', 900, 700), alt: 'Mécanicien versant de l’huile dans le moteur', caption: 'Vidange et mise à niveau', category: 'Interventions' },
    { src: img('1696494561430-de087dd0bd69', 900, 700), alt: 'Gros plan d’un disque et d’un étrier de frein', caption: 'Remplacement disques et plaquettes', category: 'Interventions' },
    { src: img('1760310936486-4dd450aab2a8', 900, 700), alt: 'Mur d’outils au-dessus de l’établi de l’atelier', caption: 'L’établi de l’atelier', category: 'Atelier' },
    { src: img('1645445522156-9ac06bc7a767', 900, 700), alt: 'Mécanicien démontant une roue', caption: 'Montage de pneumatiques', category: 'Équipe au travail' },
    { src: img('1599474151975-1f978922fa02', 900, 700), alt: 'Mécanicien travaillant sous une voiture levée', caption: 'Contrôle sous le véhicule', category: 'Équipe au travail' },
    { src: img('1619642751034-765dfdf7c58e', 900, 700), alt: 'Mains tenant une clé sur un moteur', caption: 'Intervention moteur', category: 'Interventions' },
    { src: img('1775590766345-c117265f0c1b', 900, 700), alt: 'Mécanicien utilisant une clé sur un moteur de voiture', caption: 'Entretien complet', category: 'Véhicules entretenus' },
    { src: img('1477823986828-5aff156284aa', 900, 700), alt: 'Pneus empilés dans la réserve', caption: 'La réserve de pneumatiques', category: 'Atelier' },
  ] satisfies GalleryItem[],

  /**
   * Avis clients : à remplir uniquement avec de VRAIS avis (Google, etc.).
   * Tant que la liste est vide, des emplacements sobres sont affichés.
   */
  reviews: [] as Review[],
  googleReviewsUrl: '', // lien vers la fiche Google du garage

  legal: {
    publisher: 'Garage Delmas Automobiles, SARL au capital de 10 000 € (fictif)',
    siret: '000 000 000 00000 (fictif)',
    director: 'Julien Delmas',
    host: 'Hébergeur à renseigner',
  },
}

export const navLinks = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#prestations', label: 'Nos prestations' },
  { href: '#garage', label: 'Notre garage' },
  { href: '#realisations', label: 'Nos réalisations' },
  { href: '#contact', label: 'Contact' },
] as const

export const fullAddress = `${site.contact.street}, ${site.contact.postalCode} ${site.contact.city}`
