// Mock data for TIANB clone

export const NAV_LINKS = [
  { label: 'À propos', path: '/about' },
  { label: 'Adhésion', path: '/membership' },
  { label: 'Formation', path: '/training', dropdown: [
    { label: 'Toutes les formations', path: '/training' },
    { label: 'Sécurité alimentaire', path: '/training' },
    { label: 'Service responsable des boissons', path: '/training' },
    { label: 'SIMDUT', path: '/training' },
  ]},
  { label: 'Événements', path: '/events' },
  { label: 'Publications', path: '/publications' },
  { label: 'Carrière', path: '/career' },
  { label: 'Contact', path: '/contact' },
];

export const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&q=80',
    title: 'Plus forts ensemble:',
    subtitle: 'Défendre l’industrie touristique du Nouveau-Brunswick',
    description: 'Des petites entreprises aux grandes attractions, nous sommes là pour représenter et défendre vos intérêts.',
    cta: 'En savoir plus',
    ctaLink: '/about',
  },
  {
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80',
    title: 'Connecter. Célébrer.',
    subtitle: 'Avancer ensemble pour le tourisme',
    description: 'Rejoignez le Sommet & Gala 2026 à Fredericton — trois jours de réseautage, formation et célébration.',
    cta: 'Voir l’événement',
    ctaLink: '/events',
  },
  {
    image: 'https://images.unsplash.com/photo-1542665952-14513db15293?w=1920&q=80',
    title: 'Formations pratiques.',
    subtitle: 'Conçues pour votre réalité',
    description: 'Renforcez vos compétences avec des programmes concrets, créés avec des experts de l’industrie.',
    cta: 'Découvrir les programmes',
    ctaLink: '/training',
  },
];

export const QUICK_LINKS = [
  {
    title: 'Informations sur l’adhésion',
    description: 'Tout ce que vous devez savoir pour rejoindre la voix du tourisme au Nouveau-Brunswick.',
    cta: 'En savoir plus',
    path: '/membership',
  },
  {
    title: 'Formation & Éducation',
    description: 'Renforcez vos compétences avec des programmes concrets, conçus pour répondre aux besoins de l’industrie.',
    cta: 'Découvrez les programmes',
    path: '/training',
  },
  {
    title: 'Sommet & Gala',
    description: 'Connecter. Célébrer. Avancer ensemble pour le tourisme au Nouveau-Brunswick.',
    cta: 'Voir l’événement',
    path: '/events',
  },
  {
    title: 'Blogue de plaidoyer',
    description: 'Toute l’actualité et les enjeux qui façonnent notre industrie.',
    cta: 'Lire le blogue',
    path: '/publications',
  },
];

export const BENEFITS = [
  {
    icon: 'Megaphone',
    title: 'Faites partie d’une voix unie pour l’industrie',
    description: 'Contribuez à façonner l’avenir du tourisme au Nouveau-Brunswick en rejoignant un collectif qui défend vos intérêts.',
  },
  {
    icon: 'Network',
    title: 'Développez votre réseau — et votre entreprise',
    description: 'Rejoignez une communauté solidaire de professionnels du tourisme qui partagent leurs conseils, recommandations et opportunités.',
  },
  {
    icon: 'GraduationCap',
    title: 'Accédez à des formations et événements exclusifs',
    description: 'Profitez d’occasions uniques pour apprendre, évoluer et créer des liens grâce à des ateliers, programmes et événements de réseautage réservés aux membres.',
  },
  {
    icon: 'Landmark',
    title: 'Influencez les politiques qui touchent votre entreprise',
    description: 'Assurez-vous que votre voix soit entendue dans les décisions et discussions clés, à tous les niveaux de gouvernement.',
  },
];

export const ARTICLES = [
  {
    id: 1,
    category: 'Plaidoyer',
    title: 'Investir dans l’avenir du tourisme — Fonds de bourse 2026',
    excerpt: 'Notre nouveau programme de bourse soutient la prochaine génération de leaders du tourisme.',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&q=80',
    date: '15 mars 2026',
  },
  {
    id: 2,
    category: 'Actualités',
    title: 'OFFRE D’EMPLOI — Coordonnateur(trice) de la formation',
    excerpt: 'Rejoignez l’équipe TIANB et contribuez au développement de la main-d’œuvre touristique.',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
    date: '8 mars 2026',
  },
  {
    id: 3,
    category: 'Analyses sectorielles',
    title: 'DP — Services de marketing indépendant',
    excerpt: 'Demande de propositions pour des services de marketing destinés aux acteurs du tourisme.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80',
    date: '2 mars 2026',
  },
  {
    id: 4,
    category: 'Recherche',
    title: 'Tendances du tourisme atlantique 2026',
    excerpt: 'Découvrez les principales tendances qui façonnent le tourisme dans la région atlantique.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    date: '25 février 2026',
  },
  {
    id: 5,
    category: 'Press Releases',
    title: 'TIANB annonce un partenariat stratégique',
    excerpt: 'Une nouvelle collaboration pour renforcer la voix du tourisme néo-brunswickois.',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80',
    date: '18 février 2026',
  },
  {
    id: 6,
    category: 'Actualités',
    title: 'Plan stratégique 2026-2028',
    excerpt: 'Découvrez les priorités et orientations de l’AITNB pour les trois prochaines années.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    date: '10 février 2026',
  },
];

export const ARTICLE_CATEGORIES = ['All', 'Actualités', 'Plaidoyer', 'Analyses sectorielles', 'Recherche', 'Press Releases'];

export const MEMBERSHIP_OPTIONS = [
  {
    title: 'Partenaire communautaire',
    price: '50',
    description: 'Soutenez la mission de l’AITNB et restez informé.e grâce à des mises à jour et des publications régulières.',
    features: ['Bulletin mensuel', 'Accès aux ressources publiques', 'Reconnaissance dans l’annuaire'],
  },
  {
    title: 'Opérateur touristique – petite taille',
    price: '150',
    description: 'Obtenez des outils marketing, des ressources pratiques et des occasions de réseautage adaptées à votre taille d’entreprise.',
    features: ['Tous les avantages communautaires', 'Outils marketing', 'Réductions sur les formations', 'Annuaire membre'],
  },
  {
    title: 'Opérateur touristique – moyenne taille',
    price: '350',
    description: 'Boostez votre visibilité régionale et participez à des ateliers de formation, tout en bénéficiant d’un soutien promotionnel.',
    features: ['Tous les avantages précédents', 'Visibilité régionale', 'Ateliers exclusifs', 'Soutien promotionnel'],
    popular: true,
  },
  {
    title: 'Grands opérateurs touristiques',
    price: '750',
    description: 'Accès prioritaire aux initiatives stratégiques, visibilité accrue et opportunités de partenariats sectoriels.',
    features: ['Tous les avantages précédents', 'Accès prioritaire', 'Partenariats sectoriels', 'Représentation stratégique'],
  },
  {
    title: 'Partenaire de l’industrie',
    price: '500',
    description: 'Pour les fournisseurs ou organisations associées; profitez des occasions de commandites et de leadership dans l’industrie.',
    features: ['Opportunités de commandite', 'Leadership sectoriel', 'Visibilité dans l’annuaire', 'Accès aux événements'],
  },
  {
    title: 'Étudiant·e',
    price: '25',
    description: 'Tarif réduit, accès aux événements et aux ressources de formation de l’AITNB.',
    features: ['Tarif étudiant', 'Accès aux événements', 'Ressources de formation', 'Opportunités de mentorat'],
  },
];

export const TESTIMONIALS = [
  {
    quote: 'Grâce à l’AITNB, nous avons enfin été écoutés — et pris au sérieux dans les décisions qui façonnent notre industrie.',
    name: 'Jason M.',
    role: 'Opérateur de tours d’aventure, Saint John',
  },
  {
    quote: 'Être membre de l’AITNB m’a permis de nouer des partenariats solides qui continuent de faire avancer mon entreprise.',
    name: 'Sophie L.',
    role: 'Propriétaire d’un hôtel-boutique, Miramichi',
  },
  {
    quote: 'Le soutien des autres membres et le sentiment d’appartenance font toute la différence. Grâce à l’AITNB, je ne me sens jamais seule dans cette aventure.',
    name: 'Emma R.',
    role: 'Prestataire d’expériences culturelles, Edmundston',
  },
  {
    quote: 'L’AITNB offre des formations de qualité qui répondent vraiment aux besoins concrets de notre équipe.',
    name: 'Marc D.',
    role: 'Directeur d’auberge, Caraquet',
  },
];

export const TRAININGS = [
  {
    id: 1,
    title: 'Ateliers sur le marketing numérique et de contenu',
    type: 'En personne',
    dateRange: '19 mai 2026 - 31 décembre 2026',
    location: 'Partout au Nouveau-Brunswick',
    memberPrice: 'GRATUIT',
    nonMemberPrice: '25$ + TVH',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&q=80',
  },
  {
    id: 2,
    title: 'Food Safety Training & Certification (Fredericton)',
    type: 'En personne',
    description: 'Essential food safety for licensed premises. Train your team and earn a nationally recognized 5-year certification.',
    dateRange: '10 mars 2026',
    location: 'Neighbourly Coffee, Fredericton North',
    memberPrice: 'GRATUIT',
    nonMemberPrice: '56.99$ + TVH',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
  },
  {
    id: 3,
    title: 'Formation de la main-d’œuvre en IA',
    type: 'En ligne',
    description: 'Un programme de formation à l’IA réservé aux membres de TIANB!',
    dateRange: '26 janvier 2026 - 19 mai 2026',
    location: 'En ligne',
    memberPrice: 'GRATUIT',
    nonMemberPrice: '—',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
  },
  {
    id: 4,
    title: 'Formation et certification en salubrité des aliments',
    type: 'En ligne',
    description: 'Essentiel pour les établissements titulaires de permis. Formez votre équipe et obtenez une certification reconnue 5 ans.',
    dateRange: 'Disponible toute l’année',
    location: 'En ligne',
    memberPrice: 'GRATUIT',
    nonMemberPrice: '41.50$ + TVH',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80',
  },
  {
    id: 5,
    title: 'Service responsable des boissons alcoolisées',
    type: 'En ligne',
    description: 'Si vous servez de l’alcool, la certification Boisson responsable est obligatoire au Nouveau-Brunswick.',
    dateRange: '1er janvier 2025 - 1er avril 2027',
    location: 'En ligne',
    memberPrice: 'GRATUIT',
    nonMemberPrice: '37$ + taxes',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=80',
  },
  {
    id: 6,
    title: 'Nettoyez-le bien',
    type: 'En ligne',
    description: 'Programme de certification pour le nettoyage de votre établissement.',
    dateRange: 'Depuis le 17 juillet 2025',
    location: 'En ligne',
    memberPrice: 'GRATUIT',
    nonMemberPrice: '—',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80',
  },
  {
    id: 7,
    title: 'FONDEMENTS pour le personnel des restaurants',
    type: 'En ligne',
    description: 'Vidéos courtes, impact immédiat. Donnez à vos employés les bons réflexes dès aujourd’hui.',
    dateRange: '1er janvier 2025 - 1er avril 2026',
    location: 'En ligne',
    memberPrice: 'GRATUIT',
    nonMemberPrice: '20.99$ + taxes',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
  },
  {
    id: 8,
    title: 'Formation SIMDUT et sécurité',
    type: 'En ligne',
    description: 'Système d’information sur les matières dangereuses utilisées au travail.',
    dateRange: '1er janvier 2025 - 31 décembre 2026',
    location: 'En ligne',
    memberPrice: 'GRATUIT',
    nonMemberPrice: '20.99$ + taxes',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80',
  },
  {
    id: 9,
    title: 'Acquisition de Compétences',
    type: 'En ligne',
    description: 'Programme pensé pour l’industrie du tourisme et de l’accueil du NB, en format modulaire.',
    dateRange: '1er janvier 2025 - 1er avril 2026',
    location: 'En ligne',
    memberPrice: 'GRATUIT',
    nonMemberPrice: 'À partir de 20$ + taxes',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
  },
  {
    id: 10,
    title: 'Formation « Excellence du service » — NB',
    type: 'En personne',
    description: 'Les compétences en service à la clientèle sont essentielles à la réussite de votre entreprise.',
    dateRange: '26 février 2026',
    location: 'En personne',
    memberPrice: 'GRATUIT',
    nonMemberPrice: '110$ + taxes',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80',
  },
  {
    id: 11,
    title: 'Cours et formations Emerit',
    type: 'En ligne',
    description: 'Gamme nationale de produits de formation élaborée par RH Tourisme Canada.',
    dateRange: 'Depuis le 17 juillet 2025',
    location: 'En ligne',
    memberPrice: 'GRATUIT',
    nonMemberPrice: 'Varie selon le cours',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80',
  },
];

export const STAFF = [
  {
    name: 'Ginette Doiron',
    role: 'Présidente-directrice générale',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80',
  },
  {
    name: 'Sébastien Doiron',
    role: 'Responsable des membres et des événements spéciaux',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
  },
  {
    name: 'Andrew MacDougall',
    role: 'Assistant administratif',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
  },
  {
    name: 'Anne Guimond',
    role: 'Coordonnatrice de la formation',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
  },
  {
    name: 'Marcia Laplante',
    role: 'Coordonnatrice du développement de la main-d’œuvre',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
  },
  {
    name: 'Anthony Azard',
    role: 'Communications et affaires publiques',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
  },
];

export const SUMMIT_INFO = {
  city: 'Fredericton, NB',
  venue: 'Palais des congrès de Fredericton',
  dates: '13 au 15 octobre 2026',
  highlights: [
    {
      icon: 'Users',
      title: 'Entrez en contact',
      description: 'Connectez avec professionnels, partenaires et collaborateurs.',
    },
    {
      icon: 'Lightbulb',
      title: 'Inspirez-vous',
      description: 'Apprenez des plus grands spécialistes du tourisme.',
    },
    {
      icon: 'Trophy',
      title: 'Célébrez l’excellence',
      description: 'Célébrons les acteurs du tourisme au Nouveau-Brunswick.',
    },
  ],
};
