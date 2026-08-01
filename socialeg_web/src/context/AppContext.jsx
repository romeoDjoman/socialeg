import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

// Sample Legal Data for Socialeg
export const initialLegalDomains = [
  {
    id: 'travail',
    slugId: 'travail',
    name: 'Droit du travail',
    description: 'Réglementation du travail, contrat, licenciement, salaire, santé & sécurité.',
    icon: 'briefcase',
    color: '#339CFF',
    documentsCount: 45
  },
  {
    id: 'prevoyance',
    slugId: 'prevoyance',
    name: 'Droit de prévoyance',
    description: 'Sécurité sociale, régime CNPS, retraite, prestations familiales & risques pro.',
    icon: 'shield',
    color: '#10B981',
    documentsCount: 28
  }
];

export const initialNewsArticles = [
  {
    id: 'news-smig-2026',
    title: 'Revalorisation du SMIG en Côte d\'Ivoire : Nouveaux montants et impact paie',
    category: 'LÉGISLATION',
    date: '28 Juillet 2026',
    excerpt: 'Le Décret portant revalorisation du Salaire Minimum Interprofessionnel Garanti entre en vigueur avec un réajustement des grilles salariales du secteur privé.',
    content: `La Commission Mixte Paritaire et le Ministère de l'Emploi et de la Protection Sociale de Côte d'Ivoire ont officialisé le réajustement des grilles salariales relatives au SMIG.

    Points majeurs de la réforme :
    - Augmentation du seuil plancher à 75 000 FCFA pour l'ensemble des secteurs d'activité du secteur privé.
    - Application immédiate sur les bulletins de paie du mois en cours.
    - Obligation pour les employeurs de réviser les éléments variables indexés sur le SMIG.
    
    Les inspecteurs du travail intensifieront les contrôles de conformité dans les zones industrielles d'Abidjan, San-Pédro et Bouaké.`,
    officialSource: 'https://socialeg.ci/official/decree-smig-2026'
  },
  {
    id: 'news-cnps-regime',
    title: 'Réforme CNPS : Nouveau barème des cotisations et retraite complémentaire',
    category: 'ÉCONOMIE & SOCIAL',
    date: '22 Juillet 2026',
    excerpt: 'La Caisse Nationale de Prévoyance Sociale (CNPS) déploie son nouveau portail de déclaration et ajuste le plafond des cotisations sociales.',
    content: `La CNPS introduit des ajustements majeurs sur le régime général de retraite et les prestations familiales.
    
    Principales dispositions :
    - Relèvement du plafond de cotisation pour le régime des accidents du travail et des maladies professionnelles.
    - Généralisation du téléservice e-CNPS pour les bordereaux récapitulatifs de cotisations (BRC).
    - Mise en place de pénalités automatiques pour les déclarations hors délais à compter du 1er du mois.`,
    officialSource: 'https://cnps.ci/actu-reglementation-2026'
  },
  {
    id: 'news-teletravail-ci',
    title: 'Encadrement du Télétravail : Guide juridique de l\'Inspection du Travail',
    category: 'ADMINISTRATION',
    date: '15 Juillet 2026',
    excerpt: 'Clarification des règles relatives aux heures supplémentaires et au droit à la déconnexion pour les salariés en télétravail.',
    content: `L'Inspection Générale du Travail a publié son guide pratique destiné aux DRH et juristes d'entreprise sur la gestion du travail hybride.
    
    Ce document fixe les garanties applicables en matière de temps de travail, d'indemnité d'occupation du domicile et d'équipement de travail mis à disposition par l'employeur.`,
    officialSource: 'https://travail.gouv.ci/guide-teletravail'
  }
];

export const initialRevuesArticles = [
  {
    id: 'rev-rupture-conv',
    title: 'La rupture conventionnelle homologuée en Côte d\'Ivoire : Bilan et jurisprudences',
    domain: 'Droit du travail',
    author: 'Cabinet Me Kouassi & Associés',
    readTime: '8 min',
    summary: 'Analyse approfondie des litiges fréquents lors du calcul de l\'indemnité spécifique de rupture et de l\'homologation ministérielle.',
    content: `La rupture conventionnelle introduite par le Code du travail constitue une méthode négociée de séparation.
    
    1. Liberté de consentement et contrôle de l'Inspection du Travail :
    L'absence de pression ou de vice du consentement est rigoureusement vérifiée lors de la procédure d'homologation.
    
    2. Plancher indemnitaire strict :
    L'indemnité ne peut en aucun cas être inférieure à l'indemnité légale de licenciement due en vertu de l'article L. 1234-9.`
  },
  {
    id: 'rev-essai-ccib',
    title: 'Période d\'essai et préavis selon la Convention Collective Interprofessionnelle (CCIB)',
    domain: 'Droit du travail',
    author: 'Dr. Marc N\'Guessan',
    readTime: '6 min',
    summary: 'synthèse pratique des préavis applicables par catégorie socioprofessionnelle (ouvriers, ETAM, cadres).',
    content: `La Convention Collective Interprofessionnelle de Côte d'Ivoire (CCIB) fixe des durées maximales d'essai strictes :
    - Ouvriers et employés : 8 jours à 1 mois.
    - Cadres et assimilés : 3 mois renouvelables.`
  }
];

// Single Source of Truth: Documents Juridiques de Niveau 2
export const initialLegalArticles = [
  {
    id: 'art-l1234-9',
    title: 'Code du Travail Ivoirien',
    name: 'Code du Travail Ivoirien',
    code: 'Code du Travail Ivoirien',
    category: 'CODE',
    domainId: 'travail',
    domainName: 'Droit du travail',
    subtitle: 'Loi n° 2015-532 du 20 juillet 2015',
    count: '432 Articles',
    treeNodes: [
      {
        title: 'Livre I : Des Contrats de Travail',
        children: [
          {
            title: 'Titre III : Rupture du contrat à durée indéterminée',
            children: [
              { title: 'Chapitre I : Du préavis de licenciement', sectionId: 'sec-preavis' },
              { title: 'Chapitre IV : De l\'indemnité légale (Art. L1234-9)', sectionId: 'sec-indemnite' },
              { title: 'Chapitre VII : De la Rupture Conventionnelle (Art. L1237-13)', sectionId: 'sec-rupture' }
            ]
          }
        ]
      },
      {
        title: 'Livre II : Des Salaires et de la Rémunération',
        children: [
          { title: 'Titre I : Du Salaire Minimum Interprofessionnel Garanti (SMIG)', sectionId: 'sec-smig' }
        ]
      }
    ],
    sections: [
      {
        id: 'sec-preavis',
        title: 'Chapitre I : Du préavis de licenciement',
        content: `Le préavis de licenciement est une période d'activité obligatoire imposée à l'employeur ou au salarié avant la rupture effective du contrat de travail à durée indéterminée.\n\nPendant le préavis, les obligations réciproques du contrat subsistent. Le salarié bénéficie de deux heures de liberté par jour ouvré pour la recherche d'un nouvel emploi.`
      },
      {
        id: 'sec-indemnite',
        title: 'Chapitre IV : De l\'indemnité légale de licenciement (Article L1234-9)',
        content: `Article L1234-9 du Code du travail :\n\n1. Le salarié titulaire d'un contrat de travail à durée indéterminée, licencié alors qu'il compte au moins huit mois d'ancienneté ininterrompue au service du même employeur, a droit, sauf en cas de faute grave ou lourde, à une indemnité de licenciement.\n\n2. Les modalités de calcul de cette indemnité sont déterminées par voie réglementaire :\n   - Un quart de mois de salaire par année d'ancienneté pour les années jusqu'à dix ans ;\n   - Un tiers de mois de salaire par année d'ancienneté pour les années à partir de dix ans.\n\n3. L'indemnité est calculée sur la base du salaire de référence (moyenne des 12 derniers mois ou des 3 derniers mois, le montant le plus favorable étant retenu).`
      },
      {
        id: 'sec-rupture',
        title: 'Chapitre VII : De la Rupture Conventionnelle (Article L1237-13)',
        content: `Article L1237-13 du Code du travail :\n\n1. La convention de rupture fixe le montant de l'indemnité spécifique de rupture conventionnelle qui ne peut pas être inférieur à celui de l'indemnité légale de licenciement prévue à l'article L. 1234-9.\n\n2. Elle fixe la date de rupture du contrat de travail, qui ne peut intervenir avant le lendemain du jour de l'homologation ministérielle.\n\n3. À compter de la date de sa signature, chacune des parties dispose d'un délai de rétractation de 15 jours calendaires.`
      }
    ],
    content: `Article L1234-9 du Code du travail :
    
1. Le salarié titulaire d'un contrat de travail à durée indéterminée, licencié alors qu'il compte au moins huit mois d'ancienneté ininterrompue au service du même employeur, a droit, sauf en cas de faute grave ou lourde, à une indemnité de licenciement.

2. Les modalités de calcul de cette indemnité sont déterminées par voie réglementaire :
   - Un quart de mois de salaire par année d'ancienneté pour les années jusqu'à dix ans ;
   - Un tiers de mois de salaire par année d'ancienneté pour les années à partir de dix ans.

3. L'indemnité est calculée sur la base du salaire de référence (moyenne des 12 derniers mois ou des 3 derniers mois, le montant le plus favorable étant retenu).`
  },
  {
    id: 'conv-syntec',
    title: 'Convention Collective (CCIB)',
    name: 'Convention Collective (CCIB)',
    code: 'Convention Collective (CCIB)',
    category: 'CONVENTION',
    domainId: 'travail',
    domainName: 'Droit du travail',
    subtitle: 'Accord Interprofessionnel National',
    count: '78 Articles',
    treeNodes: [
      {
        title: 'Titre I : Dispositions Générales & Champ d\'application',
        children: [{ title: 'Article 1.1 : Adhésions et révisions', sectionId: 'sec-ccib-1' }]
      },
      {
        title: 'Titre IV : Exécution du Contrat de Travail',
        children: [
          { title: 'Article 4.1 : Période d\'essai', sectionId: 'sec-ccib-essai' },
          { title: 'Article 4.2 : Préavis de licenciement et de démission', sectionId: 'sec-ccib-preavis' }
        ]
      }
    ],
    content: `Convention Collective Interprofessionnelle de Côte d'Ivoire (CCIB) :

1. Pour les salariés cadres :
   - La durée du préavis de démission ou de licenciement est fixée à 3 mois révolus.

2. Pour les salariés ETAM (Employés, Techniciens, Agents de Maîtrise) :
   - Moins de 2 ans d'ancienneté : 1 mois de préavis.
   - Plus de 2 ans d’ancienneté : 2 mois de préavis.

3. Des heures pour recherche d’emploi (2 heures par jour ouvré) sont accordées pendant la période de préavis.`
  },
  {
    id: 'decret-duree-travail',
    title: 'Décret sur la Durée du Travail',
    name: 'Décret sur la Durée du Travail',
    code: 'Décret n° 2026-104',
    category: 'DÉCRET',
    domainId: 'travail',
    domainName: 'Droit du travail',
    subtitle: 'Heures supplémentaires & repos hebdomadaire',
    count: '34 Articles',
    treeNodes: [
      {
        title: 'Titre I : Durée légale hebdomadaire de 40 heures',
        children: [
          { title: 'Article 1 : Répartition des heures de travail', sectionId: 'sec-decret-1' },
          { title: 'Article 4 : Régime des heures supplémentaires', sectionId: 'sec-decret-4' }
        ]
      }
    ],
    content: `Décret n° 2026-104 fixant les modalités d'application du temps de travail en Côte d'Ivoire :

1. La durée légale du travail dans les établissements non agricoles est fixée à 40 heures par semaine.
2. Les heures effectuées au-delà de la durée légale donnent lieu à une majoration de salaire conformément au barème réglementaire.`
  },
  {
    id: 'cnps-retraite',
    title: 'Code de Prévoyance Sociale',
    name: 'Code de Prévoyance Sociale',
    code: 'Code de Prévoyance Sociale',
    category: 'CODE',
    domainId: 'prevoyance',
    domainName: 'Droit de prévoyance',
    subtitle: 'Loi n° 99-477 modifiée',
    count: '215 Articles',
    treeNodes: [
      {
        title: 'Titre I : Organisation de la Caisse Nationale de Prévoyance Sociale',
        children: [{ title: 'Article 3 : Organes d\'administration', sectionId: 'sec-cnps-org' }]
      },
      {
        title: 'Titre II : Régime Général de Retraite',
        children: [
          { title: 'Article 12 : Conditions d\'ouverture de droits à pension', sectionId: 'sec-cnps-retraite' },
          { title: 'Article 15 : Taux et assiette de cotisations CNPS', sectionId: 'sec-cnps-taux' }
        ]
      }
    ],
    content: `Code de Prévoyance Sociale (Loi n° 99-477 modifiée) :

1. Le régime de retraite géré par la CNPS assure le versement de pensions d'ancienneté et d'invalidité aux travailleurs du secteur privé.
2. L'âge légal d'ouverture des droits à la pension de retraite est fixé à 60 ans avec un minimum de 15 années de cotisations effectives.`
  },
  {
    id: 'decret-cotisations',
    title: 'Décret Cotisations CNPS & BRC',
    name: 'Décret Cotisations CNPS & BRC',
    code: 'Décrets CNPS',
    category: 'DÉCRET',
    domainId: 'prevoyance',
    domainName: 'Droit de prévoyance',
    subtitle: 'Téléservice e-CNPS & Plafonds',
    count: '42 Textes',
    treeNodes: [
      {
        title: 'Titre I : Déclaration électronique obligatoire',
        children: [
          { title: 'Article 1 : Déploiement e-CNPS', sectionId: 'sec-brc-1' },
          { title: 'Article 5 : Pénalités de retard', sectionId: 'sec-brc-5' }
        ]
      }
    ],
    content: `Décret sur le plafonnement des cotisations sociales CNPS :

1. Les cotisations sont calculées sur la base des rémunérations brutes perçues par les salariés, sous réserve du plafond réglementaire.
2. La télédéclaration via e-CNPS est obligatoire pour tout employeur comptant au moins un salarié.`
  },
  {
    id: 'arrete-accidents',
    title: 'Arrêté Accidents du Travail',
    name: 'Arrêté Accidents du Travail',
    code: 'Arrêtés Ministériels',
    category: 'ARRÊTÉ',
    domainId: 'prevoyance',
    domainName: 'Droit de prévoyance',
    subtitle: 'Tarification des risques & indemnisation',
    count: '18 Articles',
    treeNodes: [
      {
        title: 'Titre I : Prévention et tarification des risques professionnels',
        children: [{ title: 'Article 2 : Taux de cotisation par secteur d\'activité', sectionId: 'sec-accidents-2' }]
      }
    ],
    content: `Arrêté portant tarification des cotisations dues au titre des accidents du travail et des maladies professionnelles :

1. Les taux de cotisation varient en fonction du risque propre à chaque secteur d'activité économique.
2. Les déclarations d'accident du travail doivent être souscrites dans un délai de 48 heures.`
  }
];

export const lexiconTerms = [
  { term: 'CDD', def: 'Contrat de travail pour lequel une date de fin est prévue dès la signature.' },
  { term: 'CDI', def: 'Contrat de travail sans limitation de durée.' },
  { term: 'CNPS', def: 'Caisse Nationale de Prévoyance Sociale, chargée du régime de retraite et des prestations familiales.' },
  { term: 'Congés payés', def: 'Période de repos rémunérée obligatoirement accordée par l\'employeur.' },
  { term: 'Licenciement', def: 'Rupture du contrat de travail à l\'initiative de l\'employeur.' },
  { term: 'Préavis', def: 'Délai de prévenance obligatoire avant la rupture effective du contrat de travail.' },
  { term: 'Rupture conventionnelle', def: 'Mode de rupture amiable du contrat de travail entre l\'employeur et le salarié.' },
  { term: 'SMIG', def: 'Salaire Minimum Interprofessionnel Garanti applicable en Côte d\'Ivoire.' },
];

export function AppProvider({ children }) {
  // Navigation View & ActivityBar State
  const [currentView, setCurrentView] = useState('main'); // 'main' or 'settings'
  const [activeActivity, setActiveActivity] = useState('explorer'); // default: Textes officiels

  // App Theme State
  const [theme, setTheme] = useState('system'); // 'system', 'light', 'dark'
  const [effectiveTheme, setEffectiveTheme] = useState('dark');

  // Sidebar Layout States
  const [sidebarWidth, setSidebarWidth] = useState(260);
  const [rightSidebarWidth, setRightSidebarWidth] = useState(270);
  const [terminalHeight, setTerminalHeight] = useState(200);

  // ActivityBar Expansion State (Déployé par défaut)
  const [isActivityBarExpanded, setIsActivityBarExpanded] = useState(true);
  const toggleActivityBar = () => setIsActivityBarExpanded(prev => !prev);

  // Socialeg Data States
  const [legalDomains, setLegalDomains] = useState(initialLegalDomains);
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('TOUT');

  const [newsArticles, setNewsArticles] = useState(initialNewsArticles);
  const [activeNewsId, setActiveNewsId] = useState('news-smig-2026');
  const [newsCategoryFilter, setNewsCategoryFilter] = useState('TOUS');

  const [revuesArticles, setRevuesArticles] = useState(initialRevuesArticles);
  const [activeRevueId, setActiveRevueId] = useState('rev-rupture-conv');

  const [openArticles, setOpenArticles] = useState([]);
  const [activeArticleId, setActiveArticleId] = useState(null);
  const [activeSectionId, setActiveSectionId] = useState(null);
  const [savedBookmarks, setSavedBookmarks] = useState(['art-l1234-9', 'art-l1237-13']);

  // Calculators State
  const [activeCalculator, setActiveCalculator] = useState('severance');
  const [calcSalary, setCalcSalary] = useState(3500);
  const [calcYears, setCalcYears] = useState(5);
  const [calcMonths, setCalcMonths] = useState(6);

  // Terminal Logs & Jurisprudence
  const [isTerminalOpen, setIsTerminalOpen] = useState(true);
  const [terminalTab, setTerminalTab] = useState('jurisprudence');
  const [terminalHistory, setTerminalHistory] = useState([
    { type: 'info', text: '[Socialeg Data Engine] Base juridique chargée : 12 450 Articles & 140 Conventions.' },
    { type: 'success', text: '✓ Serveur de calcul RH prêt.' }
  ]);

  const [installedPlugins, setInstalledPlugins] = useState([
    'google-docs', 'pdf', 'computer-use', 'github'
  ]);

  const [settingsTab, setSettingsTab] = useState('general');
  const [searchQuery, setSearchQuery] = useState('');

  const [settings, setSettings] = useState({
    defaultPermissions: true,
    autoApprove: true,
    fullAccess: true,
    defaultEditor: 'Socialeg Reader',
    language: 'français',
    accentColor: '#339CFF'
  });

  useEffect(() => {
    const applyTheme = () => {
      let activeTheme = theme;
      if (theme === 'system') {
        activeTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      }
      setEffectiveTheme(activeTheme);
      document.documentElement.setAttribute('data-theme', activeTheme);
    };

    applyTheme();

    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => applyTheme();
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [theme]);

  // Clic simple : remplace le contenu de l'onglet actif (ou active le document s'il est déjà ouvert)
  const openOrReplaceArticleInTab = (artIdOrDoc) => {
    let docToOpen = typeof artIdOrDoc === 'string'
      ? initialLegalArticles.find(a => a.id === artIdOrDoc)
      : artIdOrDoc;

    if (!docToOpen) {
      docToOpen = {
        id: typeof artIdOrDoc === 'string' ? artIdOrDoc : `doc-${Date.now()}`,
        title: 'Document Officiel',
        name: 'Document Officiel',
        code: 'Textes Officiels',
        domainId: 'travail',
        domainName: 'Droit du travail',
        treeNodes: [{ title: 'Structure du document', children: [{ title: 'Dispositions générales' }] }],
        content: 'Contenu du texte officiel sélectionné.'
      };
    }

    setOpenArticles(prev => {
      const exists = prev.some(a => a.id === docToOpen.id);
      if (exists) return prev;
      if (prev.length === 0) return [docToOpen];

      const activeIdx = prev.findIndex(a => a.id === activeArticleId);
      if (activeIdx !== -1) {
        const updated = [...prev];
        updated[activeIdx] = docToOpen;
        return updated;
      }

      const updated = [...prev];
      updated[updated.length - 1] = docToOpen;
      return updated;
    });

    setActiveArticleId(docToOpen.id);
    setActiveSectionId(null);
  };

  // Double clic : ouvre un NOUVEL onglet jusqu'à 50 onglets max
  const openNewArticleTab = (artIdOrDoc) => {
    let docToOpen = typeof artIdOrDoc === 'string'
      ? initialLegalArticles.find(a => a.id === artIdOrDoc)
      : artIdOrDoc;

    if (!docToOpen) {
      docToOpen = {
        id: typeof artIdOrDoc === 'string' ? artIdOrDoc : `doc-${Date.now()}`,
        title: 'Document Officiel',
        name: 'Document Officiel',
        code: 'Textes Officiels',
        domainId: 'travail',
        domainName: 'Droit du travail',
        treeNodes: [{ title: 'Structure du document', children: [{ title: 'Dispositions générales' }] }],
        content: 'Contenu du texte officiel sélectionné.'
      };
    }

    setOpenArticles(prev => {
      const exists = prev.some(a => a.id === docToOpen.id);
      if (exists) return prev;
      if (prev.length >= 50) return prev;
      return [...prev, docToOpen];
    });

    setActiveArticleId(docToOpen.id);
    setActiveSectionId(null);
  };

  // Défilement fluide vers une section du document (TOC)
  const scrollToSection = (sectionId) => {
    setActiveSectionId(sectionId);
    if (!sectionId) return;
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const toggleBookmark = (artId) => {
    setSavedBookmarks(prev => 
      prev.includes(artId) ? prev.filter(id => id !== artId) : [...prev, artId]
    );
  };

  const closeArticle = (artId) => {
    setOpenArticles(prev => {
      const filtered = prev.filter(a => a.id !== artId);
      if (activeArticleId === artId && filtered.length > 0) {
        setActiveArticleId(filtered[0].id);
      }
      return filtered;
    });
  };

  const runTerminalCommand = (cmd) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;
    const newLogs = [...terminalHistory, { type: 'cmd', text: `$ ${trimmed}` }];
    if (trimmed === 'clear') {
      setTerminalHistory([]);
      return;
    }
    newLogs.push({ type: 'output', text: `Exécution de la recherche juridique : ${trimmed}` });
    setTerminalHistory(newLogs);
  };

  const value = {
    currentView,
    setCurrentView,
    activeActivity,
    setActiveActivity,
    theme,
    setTheme,
    effectiveTheme,
    sidebarWidth,
    setSidebarWidth,
    rightSidebarWidth,
    setRightSidebarWidth,
    terminalHeight,
    setTerminalHeight,
    isActivityBarExpanded,
    toggleActivityBar,
    legalDomains,
    selectedDomain,
    setSelectedDomain,
    selectedCategory,
    setSelectedCategory,
    newsArticles,
    activeNewsId,
    setActiveNewsId,
    newsCategoryFilter,
    setNewsCategoryFilter,
    revuesArticles,
    activeRevueId,
    setActiveRevueId,
    openArticles,
    setOpenArticles,
    activeArticleId,
    setActiveArticleId,
    activeSectionId,
    scrollToSection,
    openOrReplaceArticleInTab,
    openNewArticleTab,
    closeArticle,
    savedBookmarks,
    toggleBookmark,
    activeCalculator,
    setActiveCalculator,
    calcSalary,
    setCalcSalary,
    calcYears,
    setCalcYears,
    calcMonths,
    setCalcMonths,
    isTerminalOpen,
    setIsTerminalOpen,
    terminalTab,
    setTerminalTab,
    terminalHistory,
    runTerminalCommand,
    installedPlugins,
    settingsTab,
    setSettingsTab,
    searchQuery,
    setSearchQuery,
    settings,
    updateSetting
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp doit être utilisé à l\'intérieur de AppProvider');
  }
  return context;
}
