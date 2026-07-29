import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

// Sample Legal Data for Socialeg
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
