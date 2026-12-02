export interface UniversePreview {
  id: 'sports' | 'esports' | 'casino' | 'wingames';
  label: string;
  headline: string;
  summary: string;
  highlights: string[];
  sampleFixture: {
    competition: string;
    match: string;
    context: string;
    odds: { label: string; value: string }[];
  };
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

export interface TestimonialItem {
  id: string;
  category: 'sports' | 'mobile';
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
    headline: 'Pré-match et direct sur une même vue lisible',
    summary:
      'Accédez aux rencontres Top LIVE et Top pré-match sans changer de page, avec sélection directe des cotes 1X2, favoris et alertes par rencontre.',
    highlights: [
      'Disciplines dédiées : Football, Tennis, Basketball, Hockey sur glace, Volleyball',
      'Repères immédiats : heure de coup d’envoi, score en cours et marchés principaux',
      'Bouton central Bet slip accessible à tout moment depuis la barre inférieure',
    ],
    sampleFixture: {
      competition: 'Brazil · Copa do Brasil (aperçu visuel de l’application)',
      match: 'America Natal — Corinthians Paulista',
      context: '0 : 0 · Marché 1X2',
      odds: [
        { label: 'W1', value: '7.02' },
        { label: 'X', value: '3.21' },
        { label: 'W2', value: '1.67' },
      ],
    },
  },
  {
    id: 'esports',
    label: 'Esports',
    headline: 'Compétitions numériques classées par discipline',
    summary:
      'Retrouvez l’onglet Esports directement dans la barre principale pour passer des tournois majeurs aux marchés en direct sans navigation profonde.',
    highlights: [
      'Accès direct depuis le bandeau supérieur Sports / Esports / Casino',
      'Structure de cotes homogène avec l’interface sportive pour limiter les erreurs',
      'Suivi simplifié des rencontres favorites via l’étoile et la cloche d’alerte',
    ],
    sampleFixture: {
      competition: 'ATP · Madrid Doubles (aperçu visuel pré-match)',
      match: 'Venus / Murray — Doumbia / Reboul',
      context: '02.05.24 · 13:00 · 1X2',
      odds: [
        { label: 'W1', value: '1.85' },
        { label: 'W2', value: '1.92' },
      ],
    },
  },
  {
    id: 'casino',
    label: 'Casino',
    headline: 'Transition immédiate entre paris et tables de jeu',
    summary:
      'Un seul compte et une même ergonomie épurée pour explorer l’espace Casino sans fenêtre surgissante ni surcharge graphique.',
    highlights: [
      'Contraste élevé sur fond clair pour préserver le confort de lecture',
      'Barre de navigation persistante : Populaire, Favoris, Bet slip, Historique, Menu',
      'Recherche globale accessible en un geste depuis l’en-tête',
    ],
    sampleFixture: {
      competition: 'Navigation unifiée WinWin',
      match: 'Sports · Esports · Casino · WinGames',
      context: 'Bascule en un clic',
      odds: [
        { label: 'Top', value: 'Direct' },
        { label: 'Favoris', value: 'Enregistrés' },
      ],
    },
  },
  {
    id: 'wingames',
    label: 'WinGames',
    headline: 'Jeux instantanés intégrés à l’écosystème WinWin',
    summary:
      'Des formats courts pensés pour le mobile, directement accessibles à côté des paris sportifs avec le même historique unifié.',
    highlights: [
      'Onglet dédié WinGames visible dès l’écran d’accueil',
      'Historique centralisé pour suivre l’ensemble des prises de jeu',
      'Parcours d’inscription et de connexion simplifié dès le haut de page',
    ],
    sampleFixture: {
      competition: 'Écosystème mobile WinWin',
      match: 'Accès rapide · Compte unique',
      context: 'Log in · Registration',
      odds: [
        { label: 'Accès', value: 'Mobile' },
        { label: 'Ticket', value: '1 geste' },
      ],
    },
  },
];

export const COMPETITIVE_ADVANTAGES: AdvantageItem[] = [
  {
    number: '01.',
    title: 'Lisibilité immédiate des cotes et du direct',
    summary:
      'Contrairement aux interfaces saturées de bannières, WinWin hiérarchise clairement Top LIVE, Top pré-match et marchés 1X2 sur fond clair.',
    detailRegular:
      'Repérez instantanément les écarts W1 / X / W2 et basculez d’une rencontre à l’autre en un balayage horizontal sans perdre votre ticket en cours.',
    detailDiscovery:
      'Chaque carte affiche l’essentiel : compétition, équipes, horaire ou score, et trois boutons de cotes espacés pour éviter toute erreur tactile.',
    span: 'wide',
  },
  {
    number: '02.',
    title: 'Cinq univers réunis sans rupture de parcours',
    summary:
      'Passez de Top à Sports, Esports, Casino ou WinGames depuis une barre d’onglets unique, sans recharger plusieurs applications distinctes.',
    detailRegular:
      'Enchaînez un pari combiné football et une session WinGames tout en conservant l’historique et les favoris sous la même barre inférieure.',
    detailDiscovery:
      'Des icônes explicites et des libellés courts permettent de comprendre immédiatement où se trouvent chaque sport et chaque type de jeu.',
    span: 'standard',
  },
  {
    number: '03.',
    title: 'Prise de pari pensée pour le pouce sur mobile',
    summary:
      'Le bouton central Bet slip, les filtres de disciplines et les icônes Favoris / Alertes sont positionnés pour une navigation naturelle à une main.',
    detailRegular:
      'Consultez votre historique, activez une notification de match via la cloche ou retrouvez vos équipes favorites en deux pressions maximum.',
    detailDiscovery:
      'Les boutons Inscription et Connexion restent visibles dès l’ouverture avec un contraste vert lime franc qui guide l’action principale.',
    span: 'standard',
  },
  {
    number: '04.',
    title: 'Une identité visuelle sobre qui inspire confiance',
    summary:
      'Le duo blanc structuré / vert lime WinWin privilégie la clarté fonctionnelle plutôt que les effets lumineux agressifs.',
    detailRegular:
      'Lecture confortable même en extérieur ou lors de suivis prolongés de matchs en direct, sans fatigue visuelle.',
    detailDiscovery:
      'Une charte graphique cohérente du monogramme WW jusqu’aux écrans de validation, gage de sérieux dès le premier contact.',
    span: 'wide',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Hiérarchie de l’écran d’accueil',
    winwinApproach: 'Accès direct Log in / Registration, onglets 5 univers et blocs Top LIVE / Top pré-match lisibles.',
    standardFriction: 'Carrousels promotionnels envahissants qui masquent les rencontres du jour.',
  },
  {
    criterion: 'Sélection des disciplines',
    winwinApproach: 'Filtres horizontaux explicites (All, Football, Tennis, Basketball, Ice Hockey, Volleyball).',
    standardFriction: 'Menus tiroirs multi-niveaux ralentissant l’accès aux matchs.',
  },
  {
    criterion: 'Gestion du ticket de pari',
    winwinApproach: 'Bouton central Bet slip permanent et onglet Historique adjacent dans la barre basse.',
    standardFriction: 'Panneaux flottants qui recouvrent les cotes pendant la sélection.',
  },
  {
    criterion: 'Suivi personnalisé',
    winwinApproach: 'Rappels par match (cloche) et mise en favori (étoile) intégrés directement sur chaque carte.',
    standardFriction: 'Options dispersées dans les paramètres du compte.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    category: 'sports',
    categoryLabel: 'Paris sportifs',
    quote:
      'On passe du Top LIVE au pré-match sans chercher pendant dix minutes. Les cotes 1X2 ressortent proprement et le ticket reste toujours accessible en bas de l’écran.',
    author: 'Karim B.',
    context: 'Utilisateur mobile · Exemple provisoire à remplacer',
    isProvisional: true,
  },
  {
    id: 't2',
    category: 'mobile',
    categoryLabel: 'Expérience mobile',
    quote:
      'L’interface claire repose vraiment les yeux par rapport aux sites surchargés. Ajouter un match en favori ou activer l’alerte se fait en un geste.',
    author: 'Sophie L.',
    context: 'Parieuse occasionnelle · Exemple provisoire à remplacer',
    isProvisional: true,
  },
  {
    id: 't3',
    category: 'sports',
    categoryLabel: 'Paris sportifs',
    quote:
      'Avoir le Football, le Tennis et l’Esport sur la même ligne avec un historique clair facilite le suivi au quotidien, surtout en déplacement.',
    author: 'Mehdi R.',
    context: 'Suivi multi-sports · Exemple provisoire à remplacer',
    isProvisional: true,
  },
];
