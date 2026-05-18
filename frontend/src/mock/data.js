// Mock data for REDA-NB
// Réseau des Entrepreneurs de la Diaspora Africaine du Nouveau-Brunswick

export const NAV_LINKS = [
  { label: 'À propos', path: '/about' },
  { label: 'Adhésion', path: '/membership' },
  { label: 'Programmes', path: '/training', dropdown: [
    { label: 'Formations & Mentorat', path: '/training' },
    { label: 'Jumelages d\'affaires', path: '/training' },
    { label: 'Accompagnement', path: '/training' },
  ]},
  { label: 'Événements', path: '/events' },
  { label: 'Actualités', path: '/publications' },
  { label: 'Équipe', path: '/staff' },
  { label: 'Contact', path: '/contact' },
];

export const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1920&q=80',
    title: 'Ensemble, plus forts :',
    subtitle: 'Le hub des entrepreneurs de la diaspora africaine au Nouveau-Brunswick',
    description: 'Du Nouveau-Brunswick à l\'Afrique francophone — nous fédérons, représentons et dynamisons les entrepreneurs de la diaspora.',
    cta: 'Découvrir le REDA-NB',
    ctaLink: '/about',
  },
  {
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920&q=80',
    title: 'Connecter. Collaborer.',
    subtitle: 'Bâtir des ponts d\'affaires durables',
    description: 'Des forums, conférences et jumelages pour créer des opportunités entre le Canada atlantique et l\'Afrique francophone.',
    cta: 'Voir nos événements',
    ctaLink: '/events',
  },
  {
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=1920&q=80',
    title: 'Entreprendre.',
    subtitle: 'Avec un réseau qui vous comprend',
    description: 'Rejoignez une communauté solidaire d\'entrepreneurs francophones qui partagent vos ambitions et votre héritage.',
    cta: 'Devenir membre',
    ctaLink: '/membership',
  },
];

export const QUICK_LINKS = [
  {
    title: 'Adhésion au REDA-NB',
    description: 'Tout ce que vous devez savoir pour rejoindre le hub des entrepreneurs de la diaspora africaine au Nouveau-Brunswick.',
    cta: 'En savoir plus',
    path: '/membership',
  },
  {
    title: 'Formation & Mentorat',
    description: 'Renforcez vos compétences avec des programmes de formation et de mentorat adaptés aux entrepreneurs.',
    cta: 'Découvrir les programmes',
    path: '/training',
  },
  {
    title: 'Forums & Événements',
    description: 'Connecter. Collaborer. Avancer ensemble pour l\'entrepreneuriat de la diaspora.',
    cta: 'Voir l\'agenda',
    path: '/events',
  },
  {
    title: 'Actualités & Blog',
    description: 'Toute l\'actualité, les opportunités et les enjeux qui façonnent l\'entrepreneuriat de la diaspora.',
    cta: 'Lire le blog',
    path: '/publications',
  },
];

export const BENEFITS = [
  {
    icon: 'Megaphone',
    title: 'Faites partie d\'une voix unie pour la diaspora',
    description: 'Contribuez à faire entendre les entrepreneurs de la diaspora africaine francophone au Nouveau-Brunswick et au-delà.',
  },
  {
    icon: 'Network',
    title: 'Développez votre réseau entre le NB et l\'Afrique',
    description: 'Rejoignez une communauté solidaire d\'entrepreneurs qui partagent conseils, recommandations et opportunités d\'affaires.',
  },
  {
    icon: 'GraduationCap',
    title: 'Accédez à des formations et événements exclusifs',
    description: 'Profitez d\'occasions uniques pour apprendre, évoluer et créer des liens grâce à des ateliers, forums et événements réservés aux membres.',
  },
  {
    icon: 'Landmark',
    title: 'Bénéficiez de jumelages et partenariats internationaux',
    description: 'Développez des partenariats durables entre les entreprises canadiennes, régionales et les pays africains francophones.',
  },
];

export const ARTICLES = [
  {
    id: 1,
    category: 'Plaidoyer',
    title: 'Investir dans la diaspora — Fonds entrepreneurial 2026',
    excerpt: 'Notre nouveau programme soutient la prochaine génération d\'entrepreneurs de la diaspora africaine au NB.',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
    date: '15 mars 2026',
  },
  {
    id: 2,
    category: 'Actualités',
    title: 'Mission économique Nouveau-Brunswick — Sénégal 2026',
    excerpt: 'Une délégation d\'entrepreneurs de la diaspora se rendra à Dakar pour explorer les opportunités d\'affaires.',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80',
    date: '8 mars 2026',
  },
  {
    id: 3,
    category: 'Opportunités',
    title: 'Programme de jumelage NB ↔ Côte d\'Ivoire',
    excerpt: 'Inscriptions ouvertes pour le programme de jumelage entre PME néo-brunswickoises et ivoiriennes.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80',
    date: '2 mars 2026',
  },
  {
    id: 4,
    category: 'Recherche',
    title: 'Étude : La diaspora africaine dans l\'économie atlantique',
    excerpt: 'Une analyse approfondie de la contribution économique des entrepreneurs de la diaspora dans la région atlantique.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    date: '25 février 2026',
  },
  {
    id: 5,
    category: 'Communiqués',
    title: 'REDA-NB annonce un partenariat stratégique avec la BMCE',
    excerpt: 'Une collaboration pour faciliter les transferts et financements entre le Canada et l\'Afrique francophone.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
    date: '18 février 2026',
  },
  {
    id: 6,
    category: 'Actualités',
    title: 'Plan stratégique 2026-2028 du REDA-NB',
    excerpt: 'Découvrez les priorités et orientations du réseau pour les trois prochaines années.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    date: '10 février 2026',
  },
];

export const ARTICLE_CATEGORIES = ['All', 'Actualités', 'Plaidoyer', 'Opportunités', 'Recherche', 'Communiqués'];

export const MEMBERSHIP_OPTIONS = [
  {
    title: 'Membre Sympathisant',
    price: '50',
    description: 'Soutenez la mission du REDA-NB et restez informé grâce à des mises à jour et publications régulières.',
    features: ['Bulletin mensuel', 'Accès aux ressources publiques', 'Reconnaissance dans l\'annuaire'],
  },
  {
    title: 'Entrepreneur Individuel',
    price: '150',
    description: 'Pour les entrepreneurs en démarrage : outils, ressources et réseautage adaptés à votre étape.',
    features: ['Tous les avantages Sympathisant', 'Mentorat de groupe', 'Réductions sur les formations', 'Annuaire membre'],
  },
  {
    title: 'PME Établie',
    price: '350',
    description: 'Boostez votre visibilité, participez aux jumelages et bénéficiez d\'un accompagnement personnalisé.',
    features: ['Tous les avantages précédents', 'Jumelages d\'affaires', 'Forums exclusifs', 'Visibilité régionale'],
    popular: true,
  },
  {
    title: 'Grande Entreprise',
    price: '750',
    description: 'Accès prioritaire aux initiatives stratégiques, visibilité accrue et opportunités de partenariats internationaux.',
    features: ['Tous les avantages précédents', 'Accès prioritaire', 'Missions internationales', 'Représentation stratégique'],
  },
  {
    title: 'Partenaire Institutionnel',
    price: '500',
    description: 'Pour les organismes, institutions et partenaires de l\'écosystème entrepreneurial.',
    features: ['Opportunités de commandite', 'Leadership sectoriel', 'Visibilité dans l\'annuaire', 'Accès aux événements'],
  },
  {
    title: 'Étudiant·e',
    price: '25',
    description: 'Tarif réduit, accès aux événements et aux ressources du REDA-NB pour les futurs entrepreneurs.',
    features: ['Tarif étudiant', 'Accès aux événements', 'Mentorat étudiant', 'Programmes de stage'],
  },
];

export const TESTIMONIALS = [
  {
    quote: 'Grâce au REDA-NB, j\'ai pu nouer des partenariats solides avec des entrepreneurs du Sénégal et du Cameroun qui ont transformé mon entreprise.',
    name: 'Jean-Baptiste K.',
    role: 'Fondateur, services-conseils, Moncton',
  },
  {
    quote: 'Le réseau m\'a permis d\'accéder à des opportunités de financement et de mentorat que je n\'aurais jamais trouvées seule.',
    name: 'Aïcha D.',
    role: 'Restauratrice, Tracadie',
  },
  {
    quote: 'Le sentiment d\'appartenance fait toute la différence. Au REDA-NB, je trouve une communauté qui comprend ma réalité d\'entrepreneur de la diaspora.',
    name: 'Mariam B.',
    role: 'Consultante en TI, Tracadie',
  },
  {
    quote: 'Les jumelages d\'affaires entre le NB et l\'Afrique francophone ouvrent des marchés que je n\'imaginais pas possibles.',
    name: 'Émile T.',
    role: 'Importateur-exportateur, Saint John',
  },
];

export const TRAININGS = [
  {
    id: 1,
    title: 'Démarrer son entreprise au Nouveau-Brunswick',
    type: 'En personne',
    description: 'Formation pratique sur les étapes clés pour démarrer une entreprise au NB, adaptée aux entrepreneurs immigrants.',
    dateRange: '15 mai 2026 - 31 décembre 2026',
    location: 'Moncton, Tracadie, Tracadie',
    memberPrice: 'GRATUIT',
    nonMemberPrice: '75$ + TVH',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80',
  },
  {
    id: 2,
    title: 'Accéder au financement et aux subventions',
    type: 'En ligne',
    description: 'Découvrez les programmes de financement disponibles pour entrepreneurs de la diaspora au Canada.',
    dateRange: '10 mars 2026',
    location: 'En ligne',
    memberPrice: 'GRATUIT',
    nonMemberPrice: '45$ + TVH',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80',
  },
  {
    id: 3,
    title: 'Marketing digital pour entrepreneurs',
    type: 'En ligne',
    description: 'Stratégies modernes de marketing numérique pour développer votre clientèle locale et internationale.',
    dateRange: '26 janvier 2026 - 19 mai 2026',
    location: 'En ligne',
    memberPrice: 'GRATUIT',
    nonMemberPrice: '25$ + TVH',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&q=80',
  },
  {
    id: 4,
    title: 'Exporter vers l\'Afrique francophone',
    type: 'En ligne',
    description: 'Maîtrisez les démarches d\'exportation depuis le NB vers les marchés ouest et centre-africains.',
    dateRange: 'Disponible toute l\'année',
    location: 'En ligne',
    memberPrice: 'GRATUIT',
    nonMemberPrice: '60$ + TVH',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
  },
  {
    id: 5,
    title: 'Mentorat entrepreneurial REDA-NB',
    type: 'En personne',
    description: 'Programme de jumelage avec un mentor entrepreneur expérimenté de la diaspora ou du milieu d\'affaires local.',
    dateRange: 'Cohortes trimestrielles',
    location: 'NB & en ligne',
    memberPrice: 'GRATUIT',
    nonMemberPrice: 'Réservé aux membres',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
  },
  {
    id: 6,
    title: 'Gestion financière et comptabilité',
    type: 'En ligne',
    description: 'Maîtrisez la gestion comptable et fiscale de votre entreprise au Canada.',
    dateRange: 'Cohortes mensuelles',
    location: 'En ligne',
    memberPrice: 'GRATUIT',
    nonMemberPrice: '40$ + TVH',
    image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=800&q=80',
  },
  {
    id: 7,
    title: 'Pitch & Présentation d\'affaires',
    type: 'En personne',
    description: 'Apprenez à pitcher votre projet devant des investisseurs et partenaires potentiels.',
    dateRange: '26 février 2026',
    location: 'Moncton',
    memberPrice: 'GRATUIT',
    nonMemberPrice: '110$ + TVH',
    image: 'https://images.unsplash.com/photo-1559223607-a43c990c692c?w=800&q=80',
  },
  {
    id: 8,
    title: 'Réseautage stratégique pour entrepreneurs',
    type: 'En ligne',
    description: 'Apprenez à bâtir et entretenir un réseau professionnel qui propulse votre entreprise.',
    dateRange: '1er janvier 2026 - 31 décembre 2026',
    location: 'En ligne',
    memberPrice: 'GRATUIT',
    nonMemberPrice: '25$ + TVH',
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=80',
  },
];

export const STAFF = [
  {
    name: 'À déterminer',
    role: 'Président·e du conseil d\'administration',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
  },
  {
    name: 'À déterminer',
    role: 'Vice-président·e',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80',
  },
  {
    name: 'À déterminer',
    role: 'Secrétaire général·e',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
  },
  {
    name: 'À déterminer',
    role: 'Trésorier·ère',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
  },
  {
    name: 'À déterminer',
    role: 'Coordonnateur·rice des programmes',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
  },
  {
    name: 'À déterminer',
    role: 'Responsable communications',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
  },
];

export const SUMMIT_INFO = {
  city: 'Tracadie, NB',
  venue: 'Centre des congrès de Tracadie',
  dates: '10 au 12 octobre 2026',
  highlights: [
    {
      icon: 'Users',
      title: 'Connecter',
      description: 'Rencontrez entrepreneurs de la diaspora, partenaires et investisseurs du NB et d\'Afrique francophone.',
    },
    {
      icon: 'Lightbulb',
      title: 'Apprendre',
      description: 'Inspirez-vous de leaders d\'affaires accomplis et d\'experts de l\'entrepreneuriat international.',
    },
    {
      icon: 'Trophy',
      title: 'Célébrer',
      description: 'Honorons les entrepreneurs de la diaspora qui contribuent au rayonnement économique du NB.',
    },
  ],
};

export const VALUES = [
  { title: 'Respect', desc: 'Considération mutuelle envers chaque membre et partenaire.' },
  { title: 'Inclusion', desc: 'Un réseau ouvert qui accueille toutes les voix de la diaspora.' },
  { title: 'Diversité', desc: 'Notre richesse vient de la pluralité de nos parcours.' },
  { title: 'Engagement', desc: 'Au service de notre communauté et de notre mission.' },
  { title: 'Équité', desc: 'Mêmes chances et opportunités pour tous nos membres.' },
  { title: 'Entraide', desc: 'Le partage d\'expérience et de ressources est notre force.' },
];

export const MISSION_POINTS = [
  'Fédérer, représenter et dynamiser la communauté des entrepreneurs de la diaspora africaine francophone du Nouveau-Brunswick',
  'Faciliter les connexions d\'affaires entre l\'Afrique francophone et le Nouveau-Brunswick',
  'Renforcer la collaboration avec les entreprises canadiennes et africaines aux niveaux provincial, national et international',
  'Organiser des événements, forums et conférences liés à l\'entrepreneuriat pour créer des opportunités de réseautage',
  'Développer des partenariats et jumelages durables entre entreprises locales, régionales et internationales',
  'Encourager l\'entrepreneuriat de la diaspora africaine francophone',
];
