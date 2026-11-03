// Données de navigation du dashboard Socialeg inspiré de Mobbin.
// Chaque entrée porte une "action" interprétée par WorkspaceApp (onNavigate).

export const heroColumns = [
  {
    id: 'domains',
    label: 'Domaines',
    preview: 'domain',
    items: [
      { label: 'Droit du travail', action: { tab: 'resources', domain: 'travail' } },
      { label: 'Prévoyance sociale', action: { tab: 'resources', domain: 'prevoyance' } },
      { label: 'Fiscalité & Paie', action: { tab: 'resources', domain: 'fiscalite' } },
      { label: 'Conventions collectives', action: { tab: 'resources', filter: 'Conventions' } },
      { label: 'Jurisprudence', action: { tab: 'analyses' } }
    ]
  },
  {
    id: 'texts',
    label: 'Textes officiels',
    preview: 'text',
    items: [
      { label: 'Code du Travail', action: { reader: 0 } },
      { label: 'Convention CCIB', action: { reader: 1 } },
      { label: 'Code de Prévoyance', action: { reader: 2 } },
      { label: 'Décret 96-200', action: { reader: 3 } },
      { label: 'Décret 96-201', action: { reader: 4 } }
    ]
  },
  {
    id: 'tools',
    label: 'Outils pratiques',
    preview: 'tool',
    items: [
      { label: 'Indemnités de licenciement', action: { sim: 1 } },
      { label: 'Salaire de référence', action: { sim: 2 } },
      { label: 'Préavis légal', action: { sim: 3 } },
      { label: 'Congés payés', action: { sim: 4 } },
      { label: 'Solde de tout compte', action: { sim: 5 } }
    ]
  },
  {
    id: 'flows',
    label: 'Parcours',
    preview: 'flow',
    items: [
      { label: 'Rompre un contrat', action: { sim: 1 } },
      { label: 'Suivre la veille sociale', action: { tab: 'news' } },
      { label: 'Télécharger un modèle', action: { tab: 'guides' } },
      { label: 'Consulter mes dossiers', action: { tab: 'dossiers' } },
      { label: 'Lire un décryptage', action: { tab: 'analyses' } }
    ]
  }
];

export const spotlightApps = [
  { label: 'CT', title: 'Code du Travail', bg: '#0245a4', fg: '#ffffff', action: { reader: 0 } },
  { label: 'CCIB', title: 'Convention CCIB', bg: '#059669', fg: '#ffffff', action: { reader: 1 } },
  { label: 'CNPS', title: 'Code de Prévoyance', bg: '#f97316', fg: '#ffffff', action: { reader: 2 } },
  { label: '96', title: 'Décret 96-200', bg: '#ffffff', fg: '#111111', action: { reader: 3 } },
  { label: 'SMIG', title: 'Actualités SMIG', bg: 'linear-gradient(135deg,#f59e0b,#db2777,#7c3aed)', fg: '#ffffff', action: { tab: 'news' } },
  { label: '§', title: 'Décryptages', bg: '#2563eb', fg: '#ffffff', action: { tab: 'analyses' } },
  { label: 'RH', title: 'Mes dossiers', bg: '#ffffff', fg: '#1e3a8a', action: { tab: 'dossiers' } }
];

export const spotlightScreens = [
  { label: 'Licenciement', action: { sim: 1 }, wide: false },
  { label: 'Préavis', action: { sim: 3 }, wide: false },
  { label: 'Accueil', action: { tab: 'hub' }, wide: true },
  { label: 'Congés payés', action: { sim: 4 } },
  { label: 'Résultat STC', action: { sim: 5 } },
  { label: 'Textes', action: { tab: 'resources' } },
  { label: 'Veille', action: { tab: 'news' } }
];

export const spotlightKeywords = [
  'SMIG', 'Préavis', 'Faute lourde', 'CDD', 'CDI', 'CNPS', 'Rupture conventionnelle', 'Article 18', 'Congés payés'
];

export const spotlightGroups = {
  categories: [
    {
      title: 'Droit social',
      rows: [
        { label: 'Droit du travail', count: 3, action: { tab: 'resources', domain: 'travail' } },
        { label: 'Prévoyance sociale', count: 1, action: { tab: 'resources', domain: 'prevoyance' } },
        { label: 'Fiscalité & Paie', count: 2, action: { tab: 'resources', domain: 'fiscalite' } }
      ]
    },
    {
      title: 'Contenus éditoriaux',
      rows: [
        { label: 'Actualités & réformes', count: 4, action: { tab: 'news' } },
        { label: 'Analyses & jurisprudence', count: 3, action: { tab: 'analyses' } },
        { label: 'Fiches & modèles', count: 4, action: { tab: 'guides' } }
      ]
    }
  ],
  texts: [
    {
      title: 'Lois & codes',
      rows: [
        { label: 'Code du Travail (Loi n° 2015-532)', count: 428, action: { reader: 0 } },
        { label: 'Code de Prévoyance Sociale (Loi n° 99-477)', count: 194, action: { reader: 2 } }
      ]
    },
    {
      title: 'Conventions & décrets',
      rows: [
        { label: 'Convention Collective Interprofessionnelle', count: 86, action: { reader: 1 } },
        { label: 'Décret n° 96-200 — Indemnités', count: 12, action: { reader: 3 } },
        { label: 'Décret n° 96-201 — Préavis', count: 9, action: { reader: 4 } }
      ]
    }
  ],
  tools: [
    {
      title: 'Simulateur de rupture',
      rows: [
        { label: 'Situation professionnelle', count: 1, action: { sim: 1 } },
        { label: 'Salaire de référence', count: 2, action: { sim: 2 } },
        { label: 'Préavis', count: 3, action: { sim: 3 } },
        { label: 'Compléments & congés', count: 4, action: { sim: 4 } },
        { label: 'Résultat & export', count: 5, action: { sim: 5 } }
      ]
    }
  ],
  flows: [
    {
      title: 'Parcours RH',
      rows: [
        { label: 'Rompre un contrat de travail', count: 5, action: { sim: 1 } },
        { label: 'Consulter mes dossiers', count: 3, action: { tab: 'dossiers' } },
        { label: 'Télécharger un modèle certifié', count: 4, action: { tab: 'guides' } }
      ]
    },
    {
      title: 'Veille juridique',
      rows: [
        { label: 'Suivre les réformes sociales', count: 4, action: { tab: 'news' } },
        { label: 'Lire les décryptages d\'experts', count: 3, action: { tab: 'analyses' } }
      ]
    }
  ]
};

export const showcaseCards = [
  {
    id: 'card-news',
    badge: 'VEILLE JURIDIQUE & SOCIALE',
    title: 'Suivi en direct des réformes, décrets et arrêtés ministériels',
    quote: 'Veille continue sur l’évolution du SMIG à 75 000 FCFA, la révision de la grille conventionnelle CCIB et les décrets d’application publiés au Journal Officiel.',
    highlights: [
      'Alertes immédiates sur les accords de branche et arrêtés de salaires',
      'Textes sourcés et vérifiés auprès des institutions officielles ivoiriennes'
    ],
    author: 'Source Officielle & Veille CI',
    role: 'Journal Officiel & Conseil des Ministres',
    category: 'Actualités',
    iconType: 'news',
    action: { tab: 'news' },
    ctaText: 'Consulter le fil d’actualités'
  },
  {
    id: 'card-reader',
    badge: 'CODES & LOIS CONSOLIDÉES',
    title: 'Code du Travail ivoirien et conventions interprofessionnelles',
    quote: 'Consultation intégrale du Code du Travail (Loi n° 2015-532) et de la Convention Collective Interprofessionnelle (CCIB) avec historique des réformes et décrets associés.',
    highlights: [
      'Articles 1 à 10 en accès libre • Verrouillage Premium au-delà',
      'Navigation instantanée par Livre, Titre, Chapitre et Article annoté'
    ],
    author: 'Législation Ivoirienne Consolidée',
    role: 'Loi n° 2015-532 & Décrets d’application',
    category: 'Textes officiels',
    iconType: 'reader',
    action: { reader: 0 },
    ctaText: 'Ouvrir le lecteur de codes'
  },
  {
    id: 'card-sim',
    badge: 'SIMULATEURS & CALCULS RH',
    title: 'Calculateur certifié du Solde de Tout Compte et préavis',
    quote: 'Application rigoureuse du Décret 96-200 et des tranches d’ancienneté (30%, 35%, 40%) : calcul automatique du préavis légal, de l’indemnité de licenciement et des congés payés.',
    highlights: [
      'Barèmes de calcul conformes à la doctrine de l’Inspection du Travail',
      'Simulation instantanée avec export certifié opposable'
    ],
    author: 'Barème Décret 96-200 & CCIB',
    role: 'Inspection Générale du Travail de Côte d’Ivoire',
    category: 'Outils pratiques',
    iconType: 'simulator',
    action: { sim: 1 },
    ctaText: 'Lancer une simulation STC'
  },
  {
    id: 'card-template',
    badge: 'BIBLIOTHÈQUE DE MODÈLES RH',
    title: 'Modèles de contrats, lettres de notification et actes certifiés',
    quote: 'Bibliothèque complète de documents juridiquement sécurisés rédigés par des juristes en droit ivoirien : CDI Cadre, CDD type, lettres d’avertissement et protocoles de rupture.',
    highlights: [
      'Téléchargement direct aux formats éditables Word (.docx) et PDF',
      'Clauses pré-validées selon l’Article 18.1 du Code du Travail'
    ],
    author: 'Direction Juridique Socialeg',
    role: 'Modèles opposables rédigés par des juristes ivoiriens',
    category: 'Ressources',
    iconType: 'template',
    action: { tab: 'guides' },
    ctaText: 'Télécharger les modèles RH'
  },
  {
    id: 'card-explorer',
    badge: 'ANALYSES & JURISPRUDENCE',
    title: 'Décryptages de jurisprudence et fiches pratiques d’experts',
    quote: 'Analyses approfondies des arrêts de la Cour Suprême de Côte d’Ivoire et de la CCJA en matière de licenciement pour motif économique, harcèlement et cotisations CNPS.',
    highlights: [
      'Fiches de synthèse thématiques vulgarisées pour DRH et juristes',
      'Mises en perspective avec la pratique judiciaire des tribunaux d’Abidjan'
    ],
    author: 'Comité de Rédaction Juridique',
    role: 'Cour Suprême CI & Doctrine CCJA',
    category: 'Exploration',
    iconType: 'domains',
    action: { tab: 'analyses' },
    ctaText: 'Consulter les analyses d’experts'
  },
  {
    id: 'card-search',
    badge: 'RECHERCHE UNIVERSELLE INSTANTANÉE',
    title: 'Indexation plein texte de l’ensemble du corpus juridique (⌘K)',
    quote: 'Retrouvez en quelques millisecondes n’importe quel texte officiel, barème de rupture, convention collective ou décision de justice grâce au moteur de recherche unifié.',
    highlights: [
      'Plus de 1 311 articles de lois et outils indexés en temps réel',
      'Accès immédiat par le raccourci universel Cmd + K ou Ctrl + K'
    ],
    author: 'Indexeur Plein Texte Socialeg',
    role: 'Corpus exhaustif droit social & prévoyance CI',
    category: 'Recherche',
    iconType: 'search',
    action: { tab: 'hub' },
    ctaText: 'Lancer la recherche (⌘K)'
  }
];


