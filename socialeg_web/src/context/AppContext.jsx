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
    title: 'La Rupture Conventionnelle en Droit Ivoirien : Modalités & Pièges RH',
    domain: 'Droit du Travail',
    author: 'Cabinet LegalTech Socialeg',
    readTime: '8 min',
    summary: 'Étude détaillée sur les conditions d\'homologation et le calcul de l\'indemnité légale de rupture dans les entreprises privées.',
    content: `1. Procédure et consentement des parties
    La rupture conventionnelle doit résulter d'un accord libre et non équivoque entre l'employeur et le salarié. Tout vice du consentement (pression, harcèlement) entraîne la nullité de la convention et sa requalification en licenciement sans cause réelle et sérieuse.
    
    2. Indemnité spécifique de rupture
    Le montant ne peut être inférieur à l'indemnité légale de licenciement prévue au Code du travail ivoirien. Les clauses prévoyant un montant inférieur sont réputées non écrites.`
  },
  {
    id: 'rev-clauses-essai',
    title: 'Période d\'essai & Renouvellement selon la CCIB',
    domain: 'Conventions Collectives',
    author: 'Collège des Experts Socialeg',
    readTime: '6 min',
    content: `La Convention Collective Interprofessionnelle de Côte d'Ivoire (CCIB) fixe des durées maximales d'essai strictes :
    - Ouvriers et employés : 8 jours à 1 mois.
    - Cadres et assimilés : 3 mois renouvelables.`
  }
];

export const initialLegalArticles = [
  {
    id: 'art-l1234-9',
    name: 'Code du Travail - Art. L1234-9',
    code: 'Code du Travail',
    section: 'Livre I > Titre III > Chapitre IV',
    path: 'Code du Travail > Licenciement > Indemnité légale',
    treeNodes: [
      {
        title: 'Livre I : Des Contrats de Travail',
        children: [
          {
            title: 'Titre III : Rupture du contrat à durée indéterminée',
            children: [
              { title: 'Chapitre I : Du préavis de licenciement' },
              { title: 'Chapitre IV : De l\'indemnité légale de licenciement (Art. L1234-9)' }
            ]
          }
        ]
      },
      {
        title: 'Livre II : Des Salaires et de la Rémunération',
        children: [
          { title: 'Titre I : Du Salaire Minimum Interprofessionnel Garanti (SMIG)' }
        ]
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
    id: 'art-l1237-13',
    name: 'Rupture conventionnelle - Art. L1237-13',
    code: 'Code du Travail',
    section: 'Livre I > Titre III > Chapitre VII',
    path: 'Code du Travail > Rupture conventionnelle > Homologation',
    treeNodes: [
      {
        title: 'Livre I : Des Contrats de Travail',
        children: [
          {
            title: 'Titre III : Rupture du contrat à durée indéterminée',
            children: [
              { title: 'Chapitre VII : De la Rupture Conventionnelle' },
              { title: 'Art. L1237-13 : Procédure et homologation ministérielle' }
            ]
          }
        ]
      }
    ],
    content: `Article L1237-13 du Code du travail :

1. La convention de rupture fixe le montant de l'indemnité spécifique de rupture conventionnelle qui ne peut pas être inférieur à celui de l'indemnité légale de licenciement prévue à l'article L. 1234-9.

2. Elle fixe la date de rupture du contrat de travail, qui ne peut intervenir avant le lendemain du jour de l'homologation.

3. À compter de la date de sa signature, chacune des parties dispose d'un délai de rétractation de 15 jours calendaires.`
  },
  {
    id: 'conv-syntec',
    name: 'CCIB - Convention Collective Interprofessionnelle',
    code: 'Conventions Collectives',
    section: 'Convention Nationale > Article 4.2',
    path: 'Conventions Collectives > CCIB > Démission & Préavis',
    treeNodes: [
      {
        title: 'Titre I : Dispositions Générales & Champ d\'application',
        children: [
          { title: 'Article 1.1 : Adhésions et révisions' }
        ]
      },
      {
        title: 'Titre IV : Exécution du Contrat de Travail',
        children: [
          { title: 'Article 4.1 : Période d\'essai' },
          { title: 'Article 4.2 : Préavis de licenciement et de démission' }
        ]
      }
    ],
    content: `Convention Collective Interprofessionnelle de Côte d'Ivoire (Article 4.2 - Préavis) :

1. Pour les salariés cadres :
   - La durée du préavis de démission ou de licenciement est fixée à 3 mois révolus.

2. Pour les salariés ETAM (Employés, Techniciens, Agents de Maîtrise) :
   - Moins de 2 ans d'ancienneté : 1 mois de préavis.
   - Plus de 2 ans d’ancienneté : 2 mois de préavis.

3. Des heures pour recherche d’emploi (2 heures par jour ouvré) sont accordées pendant la période de préavis.`
  },
  {
    id: 'decret-duree-travail',
    name: 'Décret n° 2026-104 - Durée du Travail',
    code: 'Décrets',
    section: 'Décret réglementaire > Titre II',
    path: 'Décrets > Durée du Travail & Repos',
    treeNodes: [
      {
        title: 'Titre I : Durée légale hebdomadaire de 40 heures',
        children: [
          { title: 'Article 1 : Répartition des heures de travail' },
          { title: 'Article 4 : Régime des heures supplémentaires' }
        ]
      }
    ],
    content: `Décret n° 2026-104 fixant les modalités d'application du temps de travail en Côte d'Ivoire :

1. La durée légale du travail dans les établissements non agricoles est fixée à 40 heures par semaine.
2. Les heures effectuées au-delà de la durée légale donnent lieu à une majoration de salaire conformément au barème réglementaire.`
  },
  {
    id: 'cnps-retraite',
    name: 'Code de Prévoyance Sociale - CNPS',
    code: 'Prévoyance Sociale',
    section: 'Loi n° 99-477 > Titre II',
    path: 'Prévoyance Sociale > CNPS > Retraite Général',
    treeNodes: [
      {
        title: 'Titre I : Organisation de la Caisse Nationale de Prévoyance Sociale',
        children: [
          { title: 'Article 3 : Organes d\'administration' }
        ]
      },
      {
        title: 'Titre II : Régime Général de Retraite',
        children: [
          { title: 'Article 12 : Conditions d\'ouverture de droits à pension' },
          { title: 'Article 15 : Taux et assiette de cotisations CNPS' }
        ]
      }
    ],
    content: `Code de Prévoyance Sociale (Loi n° 99-477 modifiée) :

1. Le régime de retraite géré par la CNPS assure le versement de pensions d'ancienneté et d'invalidité aux travailleurs du secteur privé.
2. L'âge légal d'ouverture des droits à la pension de retraite est fixé à 60 ans avec un minimum de 15 années de cotisations effectives.`
  },
  {
    id: 'decret-cotisations',
    name: 'Décret Cotisations CNPS & BRC',
    code: 'Prévoyance Sociale',
    section: 'Décret > Cotisations & Téléservices',
    path: 'Prévoyance Sociale > Déclarations BRC',
    treeNodes: [
      {
        title: 'Titre I : Déclaration électronique obligatoire',
        children: [
          { title: 'Article 1 : Déploiement e-CNPS' },
          { title: 'Article 5 : Pénalités de retard' }
        ]
      }
    ],
    content: `Décret sur le plafonnement des cotisations sociales CNPS :

1. Les cotisations sont calculées sur la base des rémunérations brutes perçues par les salariés, sous réserve du plafond réglementaire.
2. La télédéclaration via e-CNPS est obligatoire pour tout employeur comptant au moins un salarié.`
  },
  {
    id: 'arrete-accidents',
    name: 'Arrêté Tarification Accidents du Travail',
    code: 'Prévoyance Sociale',
    section: 'Arrêté Ministériel > Risques Pro',
    path: 'Prévoyance Sociale > Accidents du Travail',
    treeNodes: [
      {
        title: 'Titre I : Prévention et tarification des risques professionnels',
        children: [
          { title: 'Article 2 : Taux de cotisation par secteur d\'activité' }
        ]
      }
    ],
    content: `Arrêté portant tarification des cotisations dues au titre des accidents du travail et des maladies professionnelles :

1. Les taux de cotisation varient en fonction du risque propre à chaque secteur d'activité économique.
2. Les déclarations d'accident du travail doivent être souscrites dans un délai de 48 heures.`
  }
];

export const lexiconTerms = [
  { term: 'Alinéa', def: 'Subdivision d’un article de loi correspondant à un paragraphe débutant par un retour à la ligne.' },
  { term: 'Ancienneté', def: 'Période durant laquelle le salarié a été lié à l’employeur par un ou plusieurs contrats de travail.' },
  { term: 'Clause de non-concurrence', def: 'Clause visant à interdire au salarié d’exercer une activité concurrente après son départ de l’entreprise.' },
  { term: 'Délai de rétractation', def: 'Délai de 15 jours calendaires permettant à l’une ou l’autre des parties d’annuler une rupture conventionnelle.' },
  { term: 'Faute grave', def: 'Faute d’une gravité telle qu’elle rend impossible le maintien du salarié dans l’entreprise, privant ce dernier de préavis et d’indemnités.' },
  { term: 'Salaire de référence', def: 'Base de calcul servant à déterminer le montant des indemnités de rupture ou de congés payés.' }
];

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');
  const [effectiveTheme, setEffectiveTheme] = useState('dark');
  const [currentView, setCurrentView] = useState('main'); // 'main', 'settings'
  const [mainTab, setMainTab] = useState('plugins');

  // Active Activity: 'explorer', 'task', 'tools', 'lexicon', 'box', 'plugins'
  const [activeActivity, setActiveActivity] = useState('explorer');

  // Sidebar & Terminal Resizable Dimensions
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
  const [savedBookmarks, setSavedBookmarks] = useState(['art-l1234-9', 'art-l1237-13']);

  // Calculators State
  const [activeCalculator, setActiveCalculator] = useState('severance'); // 'severance', 'notice', 'leaves'
  const [calcSalary, setCalcSalary] = useState(3500);
  const [calcYears, setCalcYears] = useState(5);
  const [calcMonths, setCalcMonths] = useState(6);

  // Terminal Logs & Jurisprudence
  const [isTerminalOpen, setIsTerminalOpen] = useState(true);
  const [terminalTab, setTerminalTab] = useState('jurisprudence'); // 'jurisprudence', 'calculation', 'terminal'
  const [terminalHistory, setTerminalHistory] = useState([
    { type: 'info', text: '[Socialeg Data Engine] Base juridique chargée : 12 450 Articles & 140 Conventions.' },
    { type: 'success', text: '✓ Serveur de calcul RH prêt.' }
  ]);

  // Installed plugins & settings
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
        name: 'Document Officiel',
        code: 'Textes Officiels',
        path: 'Textes Officiels > Document',
        treeNodes: [{ title: 'Structure du document', children: [{ title: 'Dispositions générales' }] }],
        content: 'Contenu du texte officiel sélectionné.'
      };
    }

    setOpenArticles(prev => {
      // Si le texte est déjà ouvert dans un onglet, on ne le duplique pas
      const exists = prev.some(a => a.id === docToOpen.id);
      if (exists) return prev;
      
      // Si aucun onglet n'est ouvert, on l'ajoute
      if (prev.length === 0) return [docToOpen];

      // Trouver l'index de l'onglet actuellement affiché et actif à l'écran
      const activeIdx = prev.findIndex(a => a.id === activeArticleId);
      if (activeIdx !== -1) {
        const updated = [...prev];
        updated[activeIdx] = docToOpen;
        return updated;
      }

      // En dernier recours, remplacer le dernier onglet
      const updated = [...prev];
      updated[updated.length - 1] = docToOpen;
      return updated;
    });

    setActiveArticleId(docToOpen.id);
  };

  // Double clic : ouvre un NOUVEL onglet (épinglé) jusqu'à 50 onglets max
  const openNewArticleTab = (artIdOrDoc) => {
    let docToOpen = typeof artIdOrDoc === 'string'
      ? initialLegalArticles.find(a => a.id === artIdOrDoc)
      : artIdOrDoc;

    if (!docToOpen) {
      docToOpen = {
        id: typeof artIdOrDoc === 'string' ? artIdOrDoc : `doc-${Date.now()}`,
        name: 'Document Officiel',
        code: 'Textes Officiels',
        path: 'Textes Officiels > Document',
        treeNodes: [{ title: 'Structure du document', children: [{ title: 'Dispositions générales' }] }],
        content: 'Contenu du texte officiel sélectionné.'
      };
    }

    setOpenArticles(prev => {
      const exists = prev.some(a => a.id === docToOpen.id);
      if (exists) return prev;
      if (prev.length >= 50) return prev; // Limite de 50 onglets
      return [...prev, docToOpen];
    });

    setActiveArticleId(docToOpen.id);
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
    } else if (trimmed.includes('calcul')) {
      newLogs.push({ type: 'success', text: `Calcul d'indemnité : ${calcSalary}€ * 5 ans = 4 375€` });
    } else {
      newLogs.push({ type: 'output', text: `Commande Socialeg exécutée : ${trimmed}` });
    }
    setTerminalHistory(newLogs);
  };

  const togglePlugin = (pluginId) => {
    setInstalledPlugins(prev => 
      prev.includes(pluginId) ? prev.filter(id => id !== pluginId) : [...prev, pluginId]
    );
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        effectiveTheme,
        currentView,
        setCurrentView,
        mainTab,
        setMainTab,
        activeActivity,
        setActiveActivity,
        sidebarWidth,
        setSidebarWidth,
        rightSidebarWidth,
        setRightSidebarWidth,
        terminalHeight,
        setTerminalHeight,
        isActivityBarExpanded,
        setIsActivityBarExpanded,
        toggleActivityBar,
        legalDomains,
        setLegalDomains,
        selectedDomain,
        setSelectedDomain,
        selectedCategory,
        setSelectedCategory,
        newsArticles,
        setNewsArticles,
        activeNewsId,
        setActiveNewsId,
        newsCategoryFilter,
        setNewsCategoryFilter,
        revuesArticles,
        setRevuesArticles,
        activeRevueId,
        setActiveRevueId,
        openArticles,
        openOrReplaceArticleInTab,
        openNewArticleTab,
        activeArticleId,
        setActiveArticleId,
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
        togglePlugin,
        settingsTab,
        setSettingsTab,
        searchQuery,
        setSearchQuery,
        settings,
        updateSetting
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
