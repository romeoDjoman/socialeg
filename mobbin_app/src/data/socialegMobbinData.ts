export interface NavAction {
  tab?: string;
  domain?: string;
  filter?: string;
  reader?: number;
  sim?: number;
  slug?: string;
}

export interface HeroItem {
  label: string;
  action: NavAction;
}

export interface HeroColumn {
  id: string;
  label: string;
  preview: 'domain' | 'text' | 'tool' | 'flow';
  items: HeroItem[];
}

export interface SpotlightApp {
  label: string;
  title: string;
  bg: string;
  fg: string;
  action: NavAction;
}

export interface SpotlightScreen {
  label: string;
  action: NavAction;
  wide?: boolean;
}

export interface ShowcaseCardData {
  id: string;
  title: string;
  category: string;
  screen: 'simulator' | 'news' | 'reader' | 'template';
  locked?: boolean;
  rating?: string;
  animated?: boolean;
  data: any;
  action: NavAction;
}

export const heroColumns: HeroColumn[] = [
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

export const spotlightApps: SpotlightApp[] = [
  { label: 'CT', title: 'Code du Travail', bg: '#0245a4', fg: '#ffffff', action: { reader: 0 } },
  { label: 'CCIB', title: 'Convention CCIB', bg: '#059669', fg: '#ffffff', action: { reader: 1 } },
  { label: 'CNPS', title: 'Code de Prévoyance', bg: '#f97316', fg: '#ffffff', action: { reader: 2 } },
  { label: '96', title: 'Décret 96-200', bg: '#ffffff', fg: '#111111', action: { reader: 3 } },
  { label: 'SMIG', title: 'Actualités SMIG', bg: 'linear-gradient(135deg,#f59e0b,#db2777,#7c3aed)', fg: '#ffffff', action: { tab: 'news' } },
  { label: '§', title: 'Décryptages', bg: '#2563eb', fg: '#ffffff', action: { tab: 'analyses' } },
  { label: 'RH', title: 'Mes dossiers', bg: '#ffffff', fg: '#1e3a8a', action: { tab: 'dossiers' } }
];

export const spotlightScreens: SpotlightScreen[] = [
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

export const showcaseCards: ShowcaseCardData[] = [
  {
    id: 'card-sim',
    title: 'Simulateur Solde de Tout Compte',
    category: 'Outils',
    screen: 'simulator',
    locked: false,
    rating: '4.9',
    animated: true,
    action: { sim: 1 },
    data: {
      total: 3850000,
      salary: 650000,
      years: 5
    }
  },
  {
    id: 'card-news',
    title: 'Veille juridique & Réformes 2026',
    category: 'Actualités',
    screen: 'news',
    locked: false,
    rating: '4.8',
    action: { tab: 'news' },
    data: {
      items: [
        { id: 1, category: 'LÉGISLATION', title: 'Revalorisation du SMIG à 75 000 FCFA', date: 'Oct 2026', tagClass: 'legislation' },
        { id: 2, category: 'ÉCONOMIE & SOCIAL', title: 'Modernisation des cotisations e-CNPS', date: 'Sep 2026', tagClass: 'social' },
        { id: 3, category: 'JURISPRUDENCE', title: 'Cour d’Appel : Qualification de faute lourde', date: 'Août 2026', tagClass: 'jurisprudence' }
      ]
    }
  },
  {
    id: 'card-reader',
    title: 'Code du Travail Ivoirien — Art. 18',
    category: 'Textes officiels',
    screen: 'reader',
    locked: true,
    rating: '5.0',
    action: { reader: 0 },
    data: {
      doc: {
        type: 'LOI N° 2015-532',
        articlesCount: '428 articles',
        status: 'En vigueur consolidé',
        nodes: [
          {
            articles: [
              {
                number: 'Article 18.1',
                title: 'Rupture du contrat de travail',
                content: 'Le contrat de travail à durée indéterminée peut toujours cesser par la volonté de l\'une des parties. Cette résiliation est subordonnée à un préavis notifié par écrit avec indication du motif légitime...'
              }
            ]
          }
        ]
      }
    }
  },
  {
    id: 'card-template',
    title: 'Modèle Certifié : Lettre de Licenciement',
    category: 'Modèles',
    screen: 'template',
    locked: false,
    rating: '4.7',
    action: { tab: 'guides' },
    data: {
      tool: {
        title: 'Lettre de notification de licenciement avec préavis',
        format: 'DOCX & PDF',
        downloads: '1 240'
      }
    }
  }
];

export const SECTION_FILTER_CONFIGS = {
  news: {
    title: "Actualité",
    badgeLabel: "Actualités",
    counterLabel: "actualités juridiques",
    primaryFilters: [
      {
        id: 'category',
        label: 'Catégories',
        options: [
          { id: 'LÉGISLATION', label: 'Législation & Décrets', desc: 'Lois votées par l\'Assemblée et décrets pris en Conseil des ministres.' },
          { id: 'ÉCONOMIE & SOCIAL', label: 'Économie & Social', desc: 'Réformes CNPS, cotisations sociales et dialogue paritaire.' },
          { id: 'JURISPRUDENCE', label: 'Jurisprudence', desc: 'Arrêts de la Cour d\'Appel d\'Abidjan et Cour Suprême / CCJA.' },
          { id: 'SALAIRES & SMIG', label: 'Salaires & SMIG', desc: 'Revalorisation du SMIG à 75 000 FCFA et grilles conventionnelles.' },
          { id: 'CONDITIONS TRAVAIL', label: 'Santé & Conditions de travail', desc: 'Médecine du travail, sécurité et accidents de service.' }
        ]
      },
      {
        id: 'source',
        label: 'Sources',
        options: [
          { id: 'MEPS', label: 'Ministère de l\'Emploi (MEPS)', desc: 'Textes et circulaires du ministère de tutelle.' },
          { id: 'CNPS', label: 'Caisse Nationale de Prévoyance (CNPS)', desc: 'Portail e-CNPS et décisions de la commission de sécurité sociale.' },
          { id: 'JUSTICE', label: 'Cour d\'Appel d\'Abidjan', desc: 'Chambres sociales et tribunaux du travail.' },
          { id: 'CGECI', label: 'CGECI & Patronat', desc: 'Accords et recommandations des employeurs de Côte d\'Ivoire.' }
        ]
      },
      {
        id: 'period',
        label: 'Période',
        options: [
          { id: 'month', label: 'Ce mois-ci', desc: 'Actualités récentes publiées en Octobre 2026.' },
          { id: 'quarter', label: '3 derniers mois', desc: 'Veille consolidée du trimestre en cours.' },
          { id: 'year', label: 'Année 2026', desc: 'Toutes les réformes et arrêtés de l\'année 2026.' }
        ]
      }
    ]
  },
  resources: {
    title: "Textes officiels",
    badgeLabel: "Textes",
    counterLabel: "textes officiels",
    primaryFilters: [
      {
        id: 'type',
        label: 'Type de texte',
        options: [
          { id: 'Loi Fondamentale', label: 'Lois Fondamentales', desc: 'Code du Travail 2015-532, Code de Prévoyance Sociale.' },
          { id: 'Convention Cadre', label: 'Conventions Collectives', desc: 'CCIB 1977, Conventions sectorielles banques, BTP, commerce.' },
          { id: 'Décret d\'application', label: 'Décrets d\'application', desc: 'Décrets 96-200 sur le préavis, 96-201 sur le licenciement économique.' },
          { id: 'Arrêté ministériel', label: 'Arrêtés ministériels', desc: 'Arrêtés d\'extension et barèmes de salaires catégoriels.' }
        ]
      },
      {
        id: 'theme',
        label: 'Thématiques',
        options: [
          { id: 'Travail & Emploi', label: 'Travail & Contrats', desc: 'Relations individuelles, CDD, CDI, formation et embauche.' },
          { id: 'Rupture & Préavis', label: 'Ruptures & Contentieux', desc: 'Licenciements, indemnités conventionnelles et article 18.' },
          { id: 'Sécurité Sociale', label: 'Prévoyance & Retraite', desc: 'Plafonds de cotisations, pensions de vieillesse et maternité.' },
          { id: 'Conventions', label: 'Grilles & Classifications', desc: 'Catégories socioprofessionnelles et salaires minima.' }
        ]
      },
      {
        id: 'status',
        label: 'Statut',
        options: [
          { id: 'En vigueur', label: 'En vigueur (Consolidé)', desc: 'Textes pleinement applicables devant les tribunaux ivoiriens.' },
          { id: 'Réforme en cours', label: 'Projets & Réformes', desc: 'Textes en cours d\'examen ou de révision paritaire.' }
        ]
      }
    ]
  }
};

