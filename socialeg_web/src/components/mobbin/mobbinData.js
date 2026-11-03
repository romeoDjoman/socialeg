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
    badge: 'ACTUALITÉS JURIDIQUES',
    title: 'Veille & Réformes Sociales en Direct',
    description: 'Suivi continu des décrets, arrêtés ministériels et accords de branches en Côte d’Ivoire.',
    category: 'Actualités',
    iconType: 'news',
    action: { tab: 'news' },
    ctaText: 'Consulter le fil d’actualités',
    data: {
      tag: 'LÉGISLATION',
      flashTitle: 'Revalorisation du SMIG à 75 000 FCFA & révision de la grille conventionnelle',
      source: 'Journal Officiel de la République de Côte d’Ivoire',
      date: 'Octobre 2026',
      readTime: '3 min de lecture'
    }
  },
  {
    id: 'card-reader',
    badge: 'TEXTES OFFICIELS CONSOLIDÉS',
    title: 'Lecteur Juridique & Articles Annotés',
    description: 'Navigation rapide dans le Code du Travail, la CCIB et les décrets avec historique des réformes.',
    category: 'Textes officiels',
    iconType: 'reader',
    action: { reader: 0 },
    ctaText: 'Ouvrir le lecteur de codes',
    data: {
      docTitle: 'Code du Travail Ivoirien (Loi N° 2015-532)',
      statusBadge: 'Consolidé 2026',
      articleNumber: 'Article 18.1',
      articleTitle: 'Rupture du contrat de travail à durée indéterminée',
      snippet: 'Le contrat de travail à durée indéterminée peut toujours cesser par la volonté de l’une des parties. Cette résiliation est subordonnée à un préavis notifié par écrit...',
      meta: '428 articles consolidés • Décrets d’application liés'
    }
  },
  {
    id: 'card-sim',
    badge: 'SIMULATEURS RH & PAIE',
    title: 'Calculateurs Légaux & Solde de Tout Compte',
    description: 'Barèmes officiels Décret 96-200 et CCIB avec application des tranches d’ancienneté 30%, 35%, 40%.',
    category: 'Outils pratiques',
    iconType: 'simulator',
    action: { sim: 1 },
    ctaText: 'Tester le simulateur',
    data: {
      calculatorName: 'Indemnité de licenciement (Décret 96-200 / CCIB)',
      seniority: '5 ans d’ancienneté',
      avgSalary: '650 000 FCFA / mois',
      rates: [
        { label: '1 à 5 ans', rate: '30%' },
        { label: '6 à 10 ans', rate: '35%' },
        { label: 'Au-delà de 10 ans', rate: '40%' }
      ],
      resultAmount: '3 850 000 FCFA'
    }
  },
  {
    id: 'card-template',
    badge: 'RESSOURCES & MODÈLES RH',
    title: 'Modèles de Contrats & Actes Conformes',
    description: 'Bibliothèque de documents RH certifiés, lettres de notification, avenants et conventions types.',
    category: 'Ressources',
    iconType: 'template',
    action: { tab: 'guides' },
    ctaText: 'Télécharger un modèle',
    data: {
      docName: 'Lettre de notification de licenciement avec préavis',
      format: 'DOCX & PDF',
      complianceTag: 'Conforme Décret 96-200',
      downloads: '1 450 téléchargements',
      checklist: [
        'Visa de l’Article 18.1 du Code du Travail',
        'Notification des droits au préavis et congés payés',
        'Engagement de délivrance du certificat de travail'
      ]
    }
  },
  {
    id: 'card-explorer',
    badge: 'NAVIGATION & ARBORESCENCE',
    title: 'Explorateur Thématique des Domaines',
    description: 'Organisation structurée couvrant le travail, la prévoyance sociale, la fiscalité et les conventions.',
    category: 'Exploration',
    iconType: 'domains',
    action: { tab: 'resources' },
    ctaText: 'Explorer les 5 domaines',
    data: {
      domains: [
        { name: 'Droit du travail', count: '428 articles' },
        { name: 'Prévoyance sociale & CNPS', count: '186 articles' },
        { name: 'Convention Collective CCIB', count: '62 articles' },
        { name: 'Fiscalité & Régime des salaires', count: '38 barèmes' }
      ]
    }
  },
  {
    id: 'card-search',
    badge: 'RECHERCHE INSTANTANÉE (⌘K)',
    title: 'Spotlight Universel & Filtres Métier',
    description: 'Indexation plein texte en temps réel sur l’ensemble des 1 311 articles de lois et outils.',
    category: 'Recherche',
    iconType: 'search',
    action: { tab: 'hub' },
    ctaText: 'Lancer la recherche (⌘K)',
    data: {
      placeholder: 'SMIG, préavis, faute lourde, heures sup...',
      popularPills: ['SMIG 75 000', 'Préavis CCIB', 'Décret 96-200', 'Rupture conv.'],
      totalIndexed: '1 311 articles indexés en temps réel'
    }
  }
];


