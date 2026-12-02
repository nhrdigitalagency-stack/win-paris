export interface UniversePreview {
  id: 'sports' | 'esports' | 'casino' | 'wingames';
  label: string;
  headline: string;
  summary: string;
  highlights: string[];
}

export interface AdvantageItem {
  number: string;
  title: string;
  summary: string;
  detailRegular: string;
  detailDiscovery: string;
  span: 'wide' | 'standard';
}

export interface ComparisonRow {
  criterion: string;
  winwinApproach: string;
  standardFriction: string;
}

export interface OnboardingStep {
  step: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  category: 'switch' | 'trust';
  categoryLabel: string;
  quote: string;
  author: string;
  context: string;
  isProvisional: true;
}

export const UNIVERSE_PREVIEWS: UniversePreview[] = [
  {
    id: 'sports',
    label: 'Sports',
    headline: 'Un bookmaker lisible du pré-match jusqu’au direct',
    summary:
      'WinWin met l’essentiel sous vos yeux dès l’ouverture : compétitions phares en Top LIVE et Top pré-match, sans bannières agressives ni menus cachés.',
    highlights: [
      'Sports majeurs en accès direct : Football, Tennis, Basketball, Hockey, Volleyball',
      'Repères immédiats des rencontres en cours et à venir sur une seule vue',
      'Alertes de match et favoris intégrés pour suivre vos équipes sans effort',
    ],
  },
  {
    id: 'esports',
    label: 'Esports',
    headline: 'Les compétitions Esports au même niveau que le sport classique',
    summary:
      'Inutile de changer de plateforme : l’onglet Esports figure au premier rang de la navigation WinWin avec la même clarté de lecture.',
    highlights: [
      'Navigation directe depuis le bandeau principal de l’application',
      'Présentation homogène des rencontres pour éviter toute confusion',
      'Historique centralisé pour garder une vue claire de votre activité',
    ],
  },
  {
    id: 'casino',
    label: 'Casino',
    headline: 'Un écosystème complet avec un seul compte',
    summary:
      'En choisissant WinWin, vous accédez aussi à l’espace Casino dans la même interface sobre, sans multiplication de fenêtres ni surcharge visuelle.',
    highlights: [
      'Un seul espace joueur pour l’ensemble des univers disponibles',
      'Contraste clair et reposant pensé pour le confort sur mobile',
      'Recherche globale accessible en un geste depuis l’en-tête',
    ],
  },
  {
    id: 'wingames',
    label: 'WinGames',
    headline: 'Des jeux rapides intégrés à la même expérience fluide',
    summary:
      'WinGames complète l’offre du bookmaker avec des formats courts accessibles directement à côté des paris sportifs et de l’historique.',
    highlights: [
      'Onglet dédié visible dès l’écran d’accueil de l’application',
      'Suivi unifié via l’onglet Historique en bas d’écran',
      'Inscription et connexion rapides mises en avant dès l’ouverture',
    ],
  },
];

export const COMPETITIVE_ADVANTAGES: AdvantageItem[] = [
  {
    number: '01.',
    title: 'La clarté avant la surenchère visuelle',
    summary:
      'Là où de nombreux bookmakers saturent l’écran de bannières clignotantes, WinWin privilégie une lecture nette sur fond clair.',
    detailRegular:
      'Si vous comparez souvent plusieurs rencontres avant de vous décider, vous gagnez en confort et en rapidité dès la première minute.',
    detailDiscovery:
      'Même lors d’une première visite, la hiérarchie entre Top LIVE, Top pré-match et disciplines reste intuitive.',
    span: 'wide',
  },
  {
    number: '02.',
    title: 'Cinq univers dans une seule application',
    summary:
      'Top, Sports, Esports, Casino et WinGames cohabitent dans un parcours unifié, sans devoir multiplier les comptes.',
    detailRegular:
      'Passez d’un suivi sportif à l’esport ou aux WinGames tout en conservant le même historique et les mêmes repères.',
    detailDiscovery:
      'Vous découvrez chaque univers à votre rythme grâce à des onglets explicites et bien espacés.',
    span: 'standard',
  },
  {
    number: '03.',
    title: 'Une ergonomie pensée d’abord pour le mobile',
    summary:
      'Boutons d’inscription visibles, filtres horizontaux par sport et barre inférieure directe : tout est calibré pour le pouce.',
    detailRegular:
      'Retrouvez vos favoris, vos alertes et votre historique en un geste lors de vos déplacements.',
    detailDiscovery:
      'Les actions essentielles (Registration, Log in, recherche, menu) sont immédiatement identifiables sans tutoriel.',
    span: 'standard',
  },
  {
    number: '04.',
    title: 'Une image de marque sobre et rassurante',
    summary:
      'Le contraste net entre le blanc d’interface, le noir du monogramme WW et le vert lime WinWin inspire sérieux et maîtrise.',
    detailRegular:
      'Un environnement stable et cohérent sur la durée, loin des interfaces tape-à-l’œil qui fatiguent la lecture.',
    detailDiscovery:
      'Dès la prise de contact ou l’inscription, vous savez exactement où vous cliquez et ce qui va se passer ensuite.',
    span: 'wide',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Premier contact sur mobile',
    winwinApproach: 'Boutons Log in et Registration immédiatement lisibles au-dessus des 5 univers.',
    standardFriction: 'Écrans d’accueil encombrés par des pop-ups et promotions empilées.',
  },
  {
    criterion: 'Accès aux disciplines',
    winwinApproach: 'Filtres visuels directs (All, Football, Tennis, Basketball, Ice Hockey, Volleyball).',
    standardFriction: 'Arborescences complexes obligeant à ouvrir plusieurs sous-menus.',
  },
  {
    criterion: 'Confort de lecture',
    winwinApproach: 'Fond clair structuré, espacements généreux et accent vert lime uniquement sur l’action.',
    standardFriction: 'Interfaces sombres saturées de couleurs concurrentes difficiles à lire en journée.',
  },
  {
    criterion: 'Suivi et sérénité',
    winwinApproach: 'Favoris, rappels par match et historique regroupés dans une barre inférieure constante.',
    standardFriction: 'Historique et préférences dispersés dans des pages secondaires.',
  },
];

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    step: 'Étape 01',
    title: 'Créer votre accès en quelques instants',
    description:
      'Utilisez le bouton vert Registration dès l’ouverture de l’application WinWin pour configurer votre espace personnel.',
  },
  {
    step: 'Étape 02',
    title: 'Personnaliser vos disciplines favorites',
    description:
      'Sélectionnez vos sports ou tournois d’esport favoris avec l’étoile et activez les rappels uniquement sur les matchs qui vous intéressent.',
  },
  {
    step: 'Étape 03',
    title: 'Profiter d’une plateforme claire au quotidien',
    description:
      'Consultez Top LIVE, pré-match et votre historique depuis une seule barre de navigation mobile, ou sollicitez notre équipe via le formulaire ci-dessous.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    category: 'switch',
    categoryLabel: 'Changement de bookmaker',
    quote:
      'J’ai choisi WinWin surtout pour la clarté de son application mobile. Par rapport à mon ancien bookmaker, je retrouve mes matchs et mes favoris beaucoup plus vite, sans pub intrusive.',
    author: 'Karim B.',
    context: 'A adopté WinWin sur mobile · Exemple provisoire à remplacer',
    isProvisional: true,
  },
  {
    id: 't2',
    category: 'trust',
    categoryLabel: 'Confiance & simplicité',
    quote:
      'Ce qui m’a rassurée dès le départ, c’est la sobriété de l’interface. Tout est lisible sur fond clair, les boutons sont bien placés et on ne se sent jamais perdu dans les menus.',
    author: 'Sophie L.',
    context: 'Nouvelle utilisatrice · Exemple provisoire à remplacer',
    isProvisional: true,
  },
  {
    id: 't3',
    category: 'switch',
    categoryLabel: 'Usage multi-univers',
    quote:
      'Avoir le sport, l’esport et WinGames réunis au même endroit avec un historique propre m’a convaincu de passer sur WinWin pour mes sessions du week-end.',
    author: 'Mehdi R.',
    context: 'Suivi Football & Esports · Exemple provisoire à remplacer',
    isProvisional: true,
  },
];
