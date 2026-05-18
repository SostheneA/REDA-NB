// Bilingual mock data for REDA-NB

export const NAV_KEYS = [
  { labelKey: 'navAbout', path: '/about' },
  { labelKey: 'navMembership', path: '/membership' },
  { labelKey: 'navPrograms', path: '/training', dropdown: [
    { labelKey: 'navProgramsAll', path: '/training' },
    { labelKey: 'navProgramsTwinning', path: '/training' },
    { labelKey: 'navProgramsCoaching', path: '/training' },
  ]},
  { labelKey: 'navEvents', path: '/events' },
  { labelKey: 'navNews', path: '/publications' },
  { labelKey: 'navTeam', path: '/staff' },
  { labelKey: 'navContact', path: '/contact' },
];

export const HERO_SLIDES = [
  {
    id: 'slide1',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1920&q=80',
    titleKey: 'hero1Title', subKey: 'hero1Sub', descKey: 'hero1Desc', ctaKey: 'hero1Cta', ctaLink: '/about',
  },
  {
    id: 'slide2',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920&q=80',
    titleKey: 'hero2Title', subKey: 'hero2Sub', descKey: 'hero2Desc', ctaKey: 'hero2Cta', ctaLink: '/events',
  },
  {
    id: 'slide3',
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=1920&q=80',
    titleKey: 'hero3Title', subKey: 'hero3Sub', descKey: 'hero3Desc', ctaKey: 'hero3Cta', ctaLink: '/membership',
  },
];

export const QUICK_LINKS = [
  { titleKey: 'ql1Title', descKey: 'ql1Desc', ctaKey: 'ql1Cta', path: '/membership' },
  { titleKey: 'ql2Title', descKey: 'ql2Desc', ctaKey: 'ql2Cta', path: '/training' },
  { titleKey: 'ql3Title', descKey: 'ql3Desc', ctaKey: 'ql3Cta', path: '/events' },
  { titleKey: 'ql4Title', descKey: 'ql4Desc', ctaKey: 'ql4Cta', path: '/publications' },
];

export const BENEFITS = [
  { icon: 'Megaphone', titleKey: 'ben1Title', descKey: 'ben1Desc' },
  { icon: 'Network', titleKey: 'ben2Title', descKey: 'ben2Desc' },
  { icon: 'GraduationCap', titleKey: 'ben3Title', descKey: 'ben3Desc' },
  { icon: 'Landmark', titleKey: 'ben4Title', descKey: 'ben4Desc' },
];

export const ARTICLES = [
  {
    id: 1,
    category: { fr: 'Plaidoyer', en: 'Advocacy' },
    title: { fr: "Investir dans la diaspora — Fonds entrepreneurial 2026", en: 'Investing in the diaspora — 2026 Entrepreneurial Fund' },
    excerpt: { fr: "Notre nouveau programme soutient la prochaine génération d'entrepreneurs de la diaspora africaine au NB.", en: "Our new program supports the next generation of African diaspora entrepreneurs in NB." },
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
    date: { fr: '15 mars 2026', en: 'March 15, 2026' },
  },
  {
    id: 2,
    category: { fr: 'Actualités', en: 'News' },
    title: { fr: 'Mission économique Nouveau-Brunswick — Sénégal 2026', en: 'Economic mission New Brunswick — Senegal 2026' },
    excerpt: { fr: "Une délégation d'entrepreneurs de la diaspora se rendra à Dakar pour explorer les opportunités d'affaires.", en: 'A delegation of diaspora entrepreneurs will travel to Dakar to explore business opportunities.' },
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80',
    date: { fr: '8 mars 2026', en: 'March 8, 2026' },
  },
  {
    id: 3,
    category: { fr: 'Opportunités', en: 'Opportunities' },
    title: { fr: "Programme de jumelage NB ↔ Côte d'Ivoire", en: 'NB ↔ Ivory Coast Twinning Program' },
    excerpt: { fr: 'Inscriptions ouvertes pour le programme de jumelage entre PME néo-brunswickoises et ivoiriennes.', en: 'Registrations open for the twinning program between New Brunswick and Ivorian SMEs.' },
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80',
    date: { fr: '2 mars 2026', en: 'March 2, 2026' },
  },
  {
    id: 4,
    category: { fr: 'Recherche', en: 'Research' },
    title: { fr: "Étude : La diaspora africaine dans l'économie atlantique", en: 'Study: The African diaspora in the Atlantic economy' },
    excerpt: { fr: "Analyse approfondie de la contribution économique des entrepreneurs de la diaspora dans la région atlantique.", en: 'In-depth analysis of diaspora entrepreneurs’ economic contribution in the Atlantic region.' },
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    date: { fr: '25 février 2026', en: 'February 25, 2026' },
  },
  {
    id: 5,
    category: { fr: 'Communiqués', en: 'Press releases' },
    title: { fr: 'REDA-NB annonce un partenariat stratégique avec la BMCE', en: 'REDA-NB announces strategic partnership with BMCE' },
    excerpt: { fr: "Collaboration pour faciliter les transferts et financements entre le Canada et l'Afrique.", en: 'Collaboration to facilitate transfers and financing between Canada and Africa.' },
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
    date: { fr: '18 février 2026', en: 'February 18, 2026' },
  },
  {
    id: 6,
    category: { fr: 'Actualités', en: 'News' },
    title: { fr: 'Plan stratégique 2026-2028 du REDA-NB', en: 'REDA-NB 2026-2028 Strategic Plan' },
    excerpt: { fr: "Découvrez les priorités et orientations du réseau pour les trois prochaines années.", en: 'Discover the network’s priorities and directions for the next three years.' },
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    date: { fr: '10 février 2026', en: 'February 10, 2026' },
  },
];

export const ARTICLE_CATEGORY_KEYS = ['catAll', 'catNews', 'catAdvocacy', 'catOpps', 'catResearch', 'catReleases'];
export const ARTICLE_CATEGORY_MAP = {
  catAll: { fr: 'All', en: 'All', match: null },
  catNews: { fr: 'Actualités', en: 'News', matchFr: 'Actualités', matchEn: 'News' },
  catAdvocacy: { fr: 'Plaidoyer', en: 'Advocacy', matchFr: 'Plaidoyer', matchEn: 'Advocacy' },
  catOpps: { fr: 'Opportunités', en: 'Opportunities', matchFr: 'Opportunités', matchEn: 'Opportunities' },
  catResearch: { fr: 'Recherche', en: 'Research', matchFr: 'Recherche', matchEn: 'Research' },
  catReleases: { fr: 'Communiqués', en: 'Press releases', matchFr: 'Communiqués', matchEn: 'Press releases' },
};

export const MEMBERSHIP_OPTIONS = [
  {
    id: 'mem-supporter',
    title: { fr: 'Membre Sympathisant', en: 'Supporting Member' },
    price: '50',
    description: { fr: 'Soutenez la mission du REDA-NB et restez informé grâce à des mises à jour régulières.', en: 'Support REDA-NB’s mission and stay informed through regular updates.' },
    features: [
      { fr: 'Bulletin mensuel', en: 'Monthly newsletter' },
      { fr: 'Accès aux ressources publiques', en: 'Access to public resources' },
      { fr: "Reconnaissance dans l'annuaire", en: 'Recognition in the directory' },
    ],
  },
  {
    id: 'mem-individual',
    title: { fr: 'Entrepreneur Individuel', en: 'Individual Entrepreneur' },
    price: '150',
    description: { fr: 'Pour les entrepreneurs en démarrage : outils, ressources et réseautage adaptés.', en: 'For startup entrepreneurs: tailored tools, resources and networking.' },
    features: [
      { fr: 'Tous les avantages Sympathisant', en: 'All Supporting member benefits' },
      { fr: 'Mentorat de groupe', en: 'Group mentoring' },
      { fr: 'Réductions sur les formations', en: 'Training discounts' },
      { fr: 'Annuaire membre', en: 'Member directory' },
    ],
  },
  {
    id: 'mem-sme',
    title: { fr: 'PME Établie', en: 'Established SME' },
    price: '350',
    description: { fr: "Boostez votre visibilité, participez aux jumelages et bénéficiez d'un accompagnement personnalisé.", en: 'Boost your visibility, take part in twinning, and benefit from personalized support.' },
    features: [
      { fr: 'Tous les avantages précédents', en: 'All previous benefits' },
      { fr: "Jumelages d'affaires", en: 'Business twinning' },
      { fr: 'Forums exclusifs', en: 'Exclusive forums' },
      { fr: 'Visibilité régionale', en: 'Regional visibility' },
    ],
    popular: true,
  },
  {
    id: 'mem-large',
    title: { fr: 'Grande Entreprise', en: 'Large Enterprise' },
    price: '750',
    description: { fr: 'Accès prioritaire aux initiatives stratégiques, visibilité accrue et partenariats internationaux.', en: 'Priority access to strategic initiatives, enhanced visibility, and international partnerships.' },
    features: [
      { fr: 'Tous les avantages précédents', en: 'All previous benefits' },
      { fr: 'Accès prioritaire', en: 'Priority access' },
      { fr: 'Missions internationales', en: 'International missions' },
      { fr: 'Représentation stratégique', en: 'Strategic representation' },
    ],
  },
  {
    id: 'mem-institutional',
    title: { fr: 'Partenaire Institutionnel', en: 'Institutional Partner' },
    price: '500',
    description: { fr: "Pour les organismes, institutions et partenaires de l'écosystème entrepreneurial.", en: 'For organizations, institutions and partners in the entrepreneurial ecosystem.' },
    features: [
      { fr: 'Opportunités de commandite', en: 'Sponsorship opportunities' },
      { fr: 'Leadership sectoriel', en: 'Sector leadership' },
      { fr: "Visibilité dans l'annuaire", en: 'Directory visibility' },
      { fr: 'Accès aux événements', en: 'Event access' },
    ],
  },
  {
    id: 'mem-student',
    title: { fr: 'Étudiant·e', en: 'Student' },
    price: '25',
    description: { fr: 'Tarif réduit, accès aux événements et ressources du REDA-NB pour les futurs entrepreneurs.', en: 'Reduced rate, access to REDA-NB events and resources for future entrepreneurs.' },
    features: [
      { fr: 'Tarif étudiant', en: 'Student rate' },
      { fr: 'Accès aux événements', en: 'Event access' },
      { fr: 'Mentorat étudiant', en: 'Student mentoring' },
      { fr: 'Programmes de stage', en: 'Internship programs' },
    ],
  },
];

export const TESTIMONIALS = [
  {
    id: 'testi1',
    quote: { fr: "Grâce au REDA-NB, j'ai pu nouer des partenariats solides avec des entrepreneurs du Sénégal et du Cameroun qui ont transformé mon entreprise.", en: "Thanks to REDA-NB, I built strong partnerships with entrepreneurs from Senegal and Cameroon that transformed my business." },
    name: 'Jean-Baptiste K.',
    role: { fr: 'Fondateur, services-conseils, Moncton', en: 'Founder, consulting services, Moncton' },
  },
  {
    id: 'testi2',
    quote: { fr: "Le réseau m'a permis d'accéder à des opportunités de financement et de mentorat que je n'aurais jamais trouvées seule.", en: "The network gave me access to funding and mentoring opportunities I would never have found alone." },
    name: 'Aïcha D.',
    role: { fr: 'Restauratrice, Tracadie', en: 'Restaurateur, Tracadie' },
  },
  {
    id: 'testi3',
    quote: { fr: "Le sentiment d'appartenance fait toute la différence. Au REDA-NB, je trouve une communauté qui comprend ma réalité.", en: "The sense of belonging makes all the difference. At REDA-NB, I find a community that understands my reality." },
    name: 'Mariam B.',
    role: { fr: 'Consultante en TI, Fredericton', en: 'IT Consultant, Fredericton' },
  },
  {
    id: 'testi4',
    quote: { fr: "Les jumelages d'affaires entre le NB et l'Afrique ouvrent des marchés que je n'imaginais pas possibles.", en: 'Business twinning between NB and Africa opens markets I never imagined possible.' },
    name: 'Émile T.',
    role: { fr: 'Importateur-exportateur, Saint John', en: 'Importer-exporter, Saint John' },
  },
];

export const TRAININGS = [
  {
    id: 1,
    title: { fr: 'Démarrer son entreprise au Nouveau-Brunswick', en: 'Starting your business in New Brunswick' },
    type: 'inPerson',
    description: { fr: "Formation pratique sur les étapes clés pour démarrer une entreprise au NB, adaptée aux entrepreneurs immigrants.", en: 'Practical training on the key steps to start a business in NB, tailored to immigrant entrepreneurs.' },
    dateRange: { fr: '15 mai 2026 - 31 décembre 2026', en: 'May 15, 2026 - December 31, 2026' },
    location: { fr: 'Moncton, Fredericton, Tracadie', en: 'Moncton, Fredericton, Tracadie' },
    memberPrice: { fr: 'GRATUIT', en: 'FREE' },
    nonMemberPrice: { fr: '75$ + TVH', en: '$75 + HST' },
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80',
  },
  {
    id: 2,
    title: { fr: 'Accéder au financement et aux subventions', en: 'Accessing financing and grants' },
    type: 'online',
    description: { fr: 'Découvrez les programmes de financement disponibles pour entrepreneurs de la diaspora au Canada.', en: 'Discover the funding programs available for diaspora entrepreneurs in Canada.' },
    dateRange: { fr: '10 mars 2026', en: 'March 10, 2026' },
    location: { fr: 'En ligne', en: 'Online' },
    memberPrice: { fr: 'GRATUIT', en: 'FREE' },
    nonMemberPrice: { fr: '45$ + TVH', en: '$45 + HST' },
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80',
  },
  {
    id: 3,
    title: { fr: 'Marketing digital pour entrepreneurs', en: 'Digital marketing for entrepreneurs' },
    type: 'online',
    description: { fr: "Stratégies modernes de marketing numérique pour développer votre clientèle locale et internationale.", en: 'Modern digital marketing strategies to grow your local and international customer base.' },
    dateRange: { fr: '26 janvier 2026 - 19 mai 2026', en: 'January 26, 2026 - May 19, 2026' },
    location: { fr: 'En ligne', en: 'Online' },
    memberPrice: { fr: 'GRATUIT', en: 'FREE' },
    nonMemberPrice: { fr: '25$ + TVH', en: '$25 + HST' },
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&q=80',
  },
  {
    id: 4,
    title: { fr: "Exporter vers l'Afrique", en: 'Exporting to Africa' },
    type: 'online',
    description: { fr: "Maîtrisez les démarches d'exportation depuis le NB vers les marchés africains.", en: 'Master export procedures from NB to African markets.' },
    dateRange: { fr: "Disponible toute l'année", en: 'Available year-round' },
    location: { fr: 'En ligne', en: 'Online' },
    memberPrice: { fr: 'GRATUIT', en: 'FREE' },
    nonMemberPrice: { fr: '60$ + TVH', en: '$60 + HST' },
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
  },
  {
    id: 5,
    title: { fr: 'Mentorat entrepreneurial REDA-NB', en: 'REDA-NB entrepreneurial mentoring' },
    type: 'inPerson',
    description: { fr: 'Programme de jumelage avec un mentor entrepreneur expérimenté de la diaspora ou du milieu local.', en: 'Twinning program with an experienced entrepreneur mentor from the diaspora or local community.' },
    dateRange: { fr: 'Cohortes trimestrielles', en: 'Quarterly cohorts' },
    location: { fr: 'NB & en ligne', en: 'NB & online' },
    memberPrice: { fr: 'GRATUIT', en: 'FREE' },
    nonMemberPrice: { fr: 'Réservé aux membres', en: 'Members only' },
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
  },
  {
    id: 6,
    title: { fr: 'Gestion financière et comptabilité', en: 'Financial management and accounting' },
    type: 'online',
    description: { fr: 'Maîtrisez la gestion comptable et fiscale de votre entreprise au Canada.', en: 'Master accounting and tax management of your business in Canada.' },
    dateRange: { fr: 'Cohortes mensuelles', en: 'Monthly cohorts' },
    location: { fr: 'En ligne', en: 'Online' },
    memberPrice: { fr: 'GRATUIT', en: 'FREE' },
    nonMemberPrice: { fr: '40$ + TVH', en: '$40 + HST' },
    image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=800&q=80',
  },
  {
    id: 7,
    title: { fr: "Pitch & Présentation d'affaires", en: 'Pitch & Business Presentation' },
    type: 'inPerson',
    description: { fr: 'Apprenez à pitcher votre projet devant des investisseurs et partenaires potentiels.', en: 'Learn to pitch your project to potential investors and partners.' },
    dateRange: { fr: '26 février 2026', en: 'February 26, 2026' },
    location: { fr: 'Moncton', en: 'Moncton' },
    memberPrice: { fr: 'GRATUIT', en: 'FREE' },
    nonMemberPrice: { fr: '110$ + TVH', en: '$110 + HST' },
    image: 'https://images.unsplash.com/photo-1559223607-a43c990c692c?w=800&q=80',
  },
  {
    id: 8,
    title: { fr: 'Réseautage stratégique pour entrepreneurs', en: 'Strategic networking for entrepreneurs' },
    type: 'online',
    description: { fr: 'Apprenez à bâtir et entretenir un réseau professionnel qui propulse votre entreprise.', en: 'Learn to build and maintain a professional network that propels your business.' },
    dateRange: { fr: '1er janvier 2026 - 31 décembre 2026', en: 'January 1, 2026 - December 31, 2026' },
    location: { fr: 'En ligne', en: 'Online' },
    memberPrice: { fr: 'GRATUIT', en: 'FREE' },
    nonMemberPrice: { fr: '25$ + TVH', en: '$25 + HST' },
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=80',
  },
];

export const STAFF = [
  { id: 'staff-pres', name: 'À déterminer', roleKey: 'staffPres', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80' },
  { id: 'staff-vp', name: 'À déterminer', roleKey: 'staffVP', image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80' },
  { id: 'staff-sec', name: 'À déterminer', roleKey: 'staffSec', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80' },
  { id: 'staff-treas', name: 'À déterminer', roleKey: 'staffTreas', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80' },
  { id: 'staff-prog', name: 'À déterminer', roleKey: 'staffProg', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80' },
  { id: 'staff-comm', name: 'À déterminer', roleKey: 'staffComm', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80' },
];

export const STAFF_ROLES = {
  staffPres: { fr: "Président·e du conseil d'administration", en: 'Board President' },
  staffVP: { fr: 'Vice-président·e', en: 'Vice-President' },
  staffSec: { fr: 'Secrétaire général·e', en: 'Secretary General' },
  staffTreas: { fr: 'Trésorier·ère', en: 'Treasurer' },
  staffProg: { fr: 'Coordonnateur·rice des programmes', en: 'Programs Coordinator' },
  staffComm: { fr: 'Responsable communications', en: 'Communications Lead' },
};

export const SUMMIT_INFO = {
  city: { fr: 'Tracadie, NB', en: 'Tracadie, NB' },
  venue: { fr: 'Centre des congrès de Tracadie', en: 'Tracadie Convention Centre' },
  dates: { fr: '10 au 12 octobre 2026', en: 'October 10-12, 2026' },
  highlights: [
    { id: 'h-connect', icon: 'Users', titleKey: 'highlightConnect', descKey: 'highlightConnectD' },
    { id: 'h-learn', icon: 'Lightbulb', titleKey: 'highlightLearn', descKey: 'highlightLearnD' },
    { id: 'h-celebrate', icon: 'Trophy', titleKey: 'highlightCelebrate', descKey: 'highlightCelebrateD' },
  ],
};

export const JOBS = [
  {
    id: 'job-training-coord',
    title: { fr: 'Coordonnateur(trice) de la formation', en: 'Training Coordinator' },
    type: { fr: 'Temps plein', en: 'Full-time' },
    location: { fr: 'Tracadie, NB', en: 'Tracadie, NB' },
    desc: { fr: "Rejoignez notre équipe pour soutenir et coordonner les initiatives de formation destinées aux entrepreneurs de la diaspora.", en: 'Join our team to support and coordinate training initiatives for diaspora entrepreneurs.' },
  },
  {
    id: 'job-comms-coord',
    title: { fr: 'Coordonnateur(trice) des communications', en: 'Communications Coordinator' },
    type: { fr: 'Temps plein', en: 'Full-time' },
    location: { fr: 'Tracadie, NB / Hybride', en: 'Tracadie, NB / Hybrid' },
    desc: { fr: "Contribuez à la stratégie de communication et au rayonnement du REDA-NB.", en: "Contribute to REDA-NB's communication strategy and outreach." },
  },
  {
    id: 'job-marketing-intern',
    title: { fr: 'Stagiaire en marketing numérique', en: 'Digital Marketing Intern' },
    type: { fr: 'Stage', en: 'Internship' },
    location: { fr: 'Hybride / Été 2026', en: 'Hybrid / Summer 2026' },
    desc: { fr: "Une opportunité pour les étudiants d'acquérir une expérience pratique en marketing.", en: 'An opportunity for students to gain hands-on marketing experience.' },
  },
];

export const VALUE_KEYS = [
  { titleKey: 'valRespect', descKey: 'valRespectD' },
  { titleKey: 'valInclusion', descKey: 'valInclusionD' },
  { titleKey: 'valDiversity', descKey: 'valDiversityD' },
  { titleKey: 'valCommitment', descKey: 'valCommitmentD' },
  { titleKey: 'valEquity', descKey: 'valEquityD' },
  { titleKey: 'valSolidarity', descKey: 'valSolidarityD' },
];

export const MISSION_KEYS = ['missionP1', 'missionP2', 'missionP3', 'missionP4', 'missionP5', 'missionP6'];

// Helper to localize a value (string or {fr,en})
export const loc = (v, lang) => {
  if (v == null) return '';
  if (typeof v === 'string') return v;
  return v[lang] ?? v.fr ?? '';
};
