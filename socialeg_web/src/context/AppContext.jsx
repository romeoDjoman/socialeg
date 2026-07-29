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
    summary: 'Analyse comparative des durées de période d\'essai par catégorie professionnelle selon la Convention Collective Interprofessionnelle de Côte d\'Ivoire.',
    content: `La Convention Collective Interprofessionnelle Interprofessionnelle de Côte d'Ivoire (CCIB) fixe des durées maximales d'essai strictes :
    - Ouvriers et employés : 8 jours à 1 mois.
    - Agents de maîtrise et techniciens : 2 mois.
    - Cadres et assimilés : 3 mois renouvelables une fois par accord écrit.`
  }
];

export const initialLegalArticles = [
  {
    id: 'art-l1234-9',
    name: 'Art. L1234-9 - Indemnité de licenciement',
    code: 'Code du Travail',
    section: 'Partie 1 > Livre II > Titre III > Chapitre IV',
    path: 'Code du Travail > Licenciement > Indemnité légale',
    content: `Article L1234-9 du Code du travail :
    
1. Le salarié titulaire d'un contrat de travail à durée indéterminée, licencié alors qu'il compte au moins huit mois d'ancienneté ininterrompue au service du même employeur, a droit, sauf en cas de faute grave ou lourde, à une indemnité de licenciement.

2. Les modalités de calcul de cette indemnité sont déterminées par voie réglementaire :
   - Un quart de mois de salaire par année d'ancienneté pour les années jusqu'à dix ans ;
   - Un tiers de mois de salaire par année d'ancienneté pour les années à partir de dix ans.

3. L'indemnité est calculée sur la base du salaire de référence (moyenne des 12 derniers mois ou des 3 derniers mois, le montant le plus favorable étant retenu).`
  },
  {
    id: 'art-l1237-13',
    name: 'Art. L1237-13 - Rupture conventionnelle',
    code: 'Code du Travail',
    section: 'Partie 1 > Livre II > Titre III > Chapitre VII',
    path: 'Code du Travail > Rupture conventionnelle > Homologation',
    content: `Article L1237-13 du Code du travail :

1. La convention de rupture fixe le montant de l'indemnité spécifique de rupture conventionnelle qui ne peut pas être inférieur à celui de l'indemnité légale de licenciement prévue à l'article L. 1234-9.

2. Elle fixe la date de rupture du contrat de travail, qui ne peut intervenir avant le lendemain du jour de l'homologation.

3. À compter de la date de sa signature, chacune des parties dispose d'un délai de rétractation de 15 jours calendaires.`
  },
  {
    id: 'conv-syntec',
    name: 'Convention Collective SYNTEC - Préavis',
    code: 'Conventions Collectives',
    section: 'Brochure 3018 > Article 4.2',
    path: 'Conventions Collectives > SYNTEC > Démission & Préavis',
    content: `Convention Collective Nationale SYNTEC (Article 4.2 - Préavis) :

1. Pour les salariés cadres (Position 1.1 à 3.3) :
   - La durée du préavis de démission ou de licenciement est fixée à 3 mois révolus.

2. Pour les salariés ETAM (Employés, Techniciens, Agents de Maîtrise) :
   - Moins de 2 ans d'ancienneté : 1 mois de préavis.
   - Plus de 2 ans d’ancienneté : 2 mois de préavis.

3. Des heures pour recherche d’emploi (2 heures par jour ouvré) sont accordées pendant la période de préavis.`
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
  const [terminalHeight, setTerminalHeight] = useState(200);

  // ActivityBar Expansion State
  const [isActivityBarExpanded, setIsActivityBarExpanded] = useState(false);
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

  const [openArticles, setOpenArticles] = useState(initialLegalArticles);
  const [activeArticleId, setActiveArticleId] = useState('art-l1234-9');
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
