import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calculator, 
  Scale, 
  Search, 
  Download, 
  Plus, 
  CheckCircle2, 
  AlertTriangle, 
  FolderOpen, 
  ArrowUpRight, 
  ArrowLeft,
  ArrowRight,
  BookOpen, 
  Calendar, 
  Gift, 
  Clock, 
  Coins, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  Layers,
  FileText,
  FileCheck,
  Newspaper,
  FileSpreadsheet,
  Bookmark,
  ExternalLink,
  Filter,
  Eye,
  X,
  Share2,
  ZoomIn,
  ZoomOut,
  Sun,
  Moon,
  Type,
  ListTree,
  Inbox,
  User,
  Bell,
  Zap,
  Briefcase,
  Command,
  HelpCircle
} from 'lucide-react';
import { useAuthStore } from './store/useAuthStore';
import './styles/socialeg-desktop.css';

export default function WorkspaceApp() {
  const { user, isAuthenticated } = useAuthStore();

  // Navigation du Workspace :
  // 'hub' : Catalogue d'accueil des simulateurs
  // 'sim-licenciement' : Parcours pas-à-pas du simulateur d'indemnités de licenciement
  // 'sim-preavis' : Simulateur de préavis (dérivé spécialisé)
  // 'sim-stc' : Simulateur de solde de tout compte
  // 'dossiers' : Historique des calculs & dossiers salariés
  const [activeTab, setActiveTab] = useState('hub');
  
  // Étape courante du parcours progressif (1 à 5)
  const [currentStep, setCurrentStep] = useState(1);

  // Accordéon options avancées pour l'étape 4
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);

  // Palette de commandes ⌘K
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [cmdSearch, setCmdSearch] = useState('');

  // Modal des raccourcis clavier (?)
  const [isShortcutsModalOpen, setIsShortcutsModalOpen] = useState(false);

  // Barre latérale redimensionnable (220px à 420px)
  const [sidebarWidth, setSidebarWidth] = useState(260);
  const [isResizing, setIsResizing] = useState(false);
  const resizerRef = useRef(null);

  // =========================================================================
  // DONNÉES DU MOTEUR DE CALCUL (LOI N° 2015-532, DÉCRETS 96-200/201 ET CCIB)
  // =========================================================================
  const [salaireBase, setSalaireBase] = useState(475000); // Salaire mensuel de référence
  const [ancienneteAnnees, setAncienneteAnnees] = useState(14); // Ancienneté
  const [statut, setStatut] = useState('employe'); // 'cadre' | 'employe' | 'ouvrier'
  const [motifDepart, setMotifDepart] = useState('licenciement'); // 'licenciement' | 'faute_lourde' | 'demission' | 'rupture_conventionnelle' | 'retraite'
  
  // Préavis
  const [preavisMois, setPreavisMois] = useState(3);
  const [preavisEffectue, setPreavisEffectue] = useState('non'); // 'oui' | 'non'
  
  // Congés payés
  const [moisDepuisDernierConge, setMoisDepuisDernierConge] = useState(7);
  const [joursCongesAcquis, setJoursCongesAcquis] = useState(16);
  const [modeCalculCongesAuto, setModeCalculCongesAuto] = useState(true);

  // Éléments complémentaires
  const [inclureSalairePresence, setInclureSalairePresence] = useState(true);
  const [salairePresenceMontant, setSalairePresenceMontant] = useState(475000);
  const [inclureGratification, setInclureGratification] = useState(false);
  const [gratificationMontant, setGratificationMontant] = useState(0);

  // Dommages et intérêts (licenciement abusif, max 20 mois)
  const [estLicenciementAbusif, setEstLicenciementAbusif] = useState(false);
  const [moisPrejudiceAbusif, setMoisPrejudiceAbusif] = useState(6);

  // Éléments de recherche & filtres
  const [mobileSearch, setMobileSearch] = useState('');
  const [mobileNewsFilter, setMobileNewsFilter] = useState('TOUT');
  const [mobileResourcesFilter, setMobileResourcesFilter] = useState('TOUT');
  const [mobileAnalysesFilter, setMobileAnalysesFilter] = useState('TOUT');
  const [mobileToolsFilter, setMobileToolsFilter] = useState('TOUT');
  const [selectedLegalDomain, setSelectedLegalDomain] = useState('travail'); // 'travail' | 'prevoyance' | 'fiscalite'

  // États du Lecteur Interactif & Immersif (Parité Mobile)
  const [selectedDocForReader, setSelectedDocForReader] = useState(null);
  const [selectedArticleForReader, setSelectedArticleForReader] = useState(null);
  const [readerTheme, setReaderTheme] = useState('light'); // 'light' | 'sepia' | 'dark'
  const [readerFontSize, setReaderFontSize] = useState(15);
  const [readerActiveNodeId, setReaderActiveNodeId] = useState(null);
  const [readerSearchQuery, setReaderSearchQuery] = useState('');

  // Profil de l'utilisateur actif (Parité avec l'inscription Mobile Socialeg : Particular, Enterprise, Lawyer, Student)
  const [userProfile, setUserProfile] = useState('Lawyer');
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  // Configuration métier selon le profil
  const profileConfigs = {
    Lawyer: {
      label: 'Avocat / Juriste',
      shortLabel: 'Avocat / Juriste',
      ficheCode: 'SOCIALEG-JUR-2026',
      title: 'Tableau de Bord Juridique — Veille, Simulateurs & Contentieux RH',
      reference: 'Loi n° 2015-532 • CCIB 1977 • Jurisprudence Sociale',
      stat1Label: 'Dossiers en cours',
      stat1Val: '12 dossiers',
      stat1Sub: 'Actifs & opposables',
      stat2Label: 'Jurisprudences & Textes',
      stat2Val: '184 articles',
      stat2Sub: 'Code du travail annoté',
      stat3Label: 'Plafond légal abusif',
      stat3Val: '20 mois max',
      stat3Sub: 'Article 18 (Barème CI)',
      stat4Label: 'Certification',
      stat4Val: 'Conforme MEPS',
      stat4Sub: 'Mise à jour 2026',
      recommendedAction: 'Consulter la jurisprudence et les barèmes de licenciement abusif',
    },
    Enterprise: {
      label: 'Entreprise / DRH',
      shortLabel: 'Entreprise / DRH',
      ficheCode: 'SOCIALEG-DRH-2026',
      title: 'Tableau de Bord DRH — Gestion Sociale, Ruptures & Conformité',
      reference: 'Loi n° 2015-532 • Décrets 96-200/201 • CCIB',
      stat1Label: 'Effectif sous veille',
      stat1Val: '48 salariés',
      stat1Sub: 'Grilles CCIB suivies',
      stat2Label: 'Simulations RH',
      stat2Val: '6 ce mois',
      stat2Sub: 'Licenciements & STC',
      stat3Label: 'Règle Préavis CCIB',
      stat3Val: '1 à 3 mois',
      stat3Sub: 'Selon ancienneté & statut',
      stat4Label: 'Conformité sociale',
      stat4Val: '100% Conforme',
      stat4Sub: 'Déclarations CNPS à jour',
      recommendedAction: 'Générer une simulation de solde de tout compte conforme',
    },
    Particular: {
      label: 'Particulier / Salarié',
      shortLabel: 'Salarié / Particulier',
      ficheCode: 'SOCIALEG-SAL-2026',
      title: 'Tableau de Bord Salarié — Droits Sociaux & Calcul des Indemnités',
      reference: 'Code du Travail Ivoirien • Vos droits garantis',
      stat1Label: 'Mes droits légaux',
      stat1Val: 'CDI / CDD',
      stat1Sub: 'Statut vérifié',
      stat2Label: 'Simulateur direct',
      stat2Val: 'Indemnités',
      stat2Sub: 'Calcul en 5 étapes',
      stat3Label: 'Congés payés',
      stat3Val: '2,2 j / mois',
      stat3Sub: 'Règle légale ivoirienne',
      stat4Label: 'Protection',
      stat4Val: 'Inspection',
      stat4Sub: 'Recours & Modèles',
      recommendedAction: 'Vérifier vos indemnités de départ et préavis de rupture',
    },
    Student: {
      label: 'Étudiant / Chercheur',
      shortLabel: 'Étudiant / Chercheur',
      ficheCode: 'SOCIALEG-ACAD-2026',
      title: 'Tableau de Bord Académique — Textes de Lois, Codes & Doctrine Sociale',
      reference: 'Université FHB • Faculté de Droit • Lois 2015-532',
      stat1Label: 'Textes référencés',
      stat1Val: '394 articles',
      stat1Sub: 'Législation intégrale',
      stat2Label: 'Fiches de synthèse',
      stat2Val: '32 fiches',
      stat2Sub: 'Ruptures, Salaires, CNPS',
      stat3Label: 'Méthodes de calcul',
      stat3Val: 'Déc. 96-200',
      stat3Sub: 'Exemples commentés',
      stat4Label: 'Accès libre',
      stat4Val: 'Open Legal',
      stat4Sub: 'Socialeg Recherche',
      recommendedAction: 'Explorer les textes officiels et analyses de jurisprudence',
    }
  };

  // États Dashboard Fiche France Compétences (Simulateurs & Textes de Lois)
  const [activeAnchor, setActiveAnchor] = useState('anchor1');
  const [openAccordions, setOpenAccordions] = useState({
    anchor1: true,
    anchor2: true,
    anchor3: true,
    anchor4: false,
    anchor5: false,
    anchor6: false,
    anchor7: true,
    anchor8: false
  });

  const toggleAccordion = (anchorId) => {
    setOpenAccordions(prev => ({
      ...prev,
      [anchorId]: !prev[anchorId]
    }));
  };

  const scrollToAnchor = (anchorId) => {
    setActiveAnchor(anchorId);
    if (!openAccordions[anchorId]) {
      setOpenAccordions(prev => ({ ...prev, [anchorId]: true }));
    }
    const el = document.getElementById(anchorId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentProfileConfig = profileConfigs[userProfile] || profileConfigs.Lawyer;



  // Données de Veille Juridique Flash Info Côte d'Ivoire
  const [activeFlashIndex, setActiveFlashIndex] = useState(0);
  const [isFlashPaused, setIsFlashPaused] = useState(false);
  const flashLegalNews = [
    {
      id: 1,
      tag: "SMIG 2026",
      title: "Revalorisation du SMIG à 75 000 FCFA & révision de la grille conventionnelle interprofessionnelle",
      source: "Décret exécutif • Ministère de l'Emploi",
      date: "14 Oct. 2026",
      details: "Application stricte de la revalorisation du SMIG à 75 000 FCFA. Les employeurs sont tenus de réajuster les salaires de base sous peine de sanctions des inspecteurs du travail.",
      actionTab: "news"
    },
    {
      id: 2,
      tag: "JURISPRUDENCE SOCIALE",
      title: "Cour d'Appel d'Abidjan : rappel impératif du plafond légal de 20 mois pour licenciement abusif",
      source: "Arrêt n° 412/2026 • Chambre Sociale",
      date: "08 Oct. 2026",
      details: "L'article 18 du Code du travail interdit expressément toute allocation de dommages et intérêts excédant 20 mois de salaire brut, y compris en cas de rupture vexatoire.",
      actionTab: "analyses"
    },
    {
      id: 3,
      tag: "CONFORMITÉ CNPS",
      title: "Dématérialisation obligatoire des déclarations e-CNPS et attestations de régularité sociale",
      source: "Circulaire générale CNPS Côte d'Ivoire",
      date: "02 Oct. 2026",
      details: "Toutes les cotisations retraite, accidents du travail et prestations familiales doivent être certifiées et télédéclarées en ligne sans délai de grâce.",
      actionTab: "resources"
    },
    {
      id: 4,
      tag: "RÉFORME CONTRACTUELLE",
      title: "Encadrement du télétravail : obligation de prise en charge des charges d'énergie et de connexion",
      source: "Commission Paritaire Mixte CGECI - Syndicats",
      date: "26 Sept. 2026",
      details: "Les avenants télétravail doivent mentionner l'indemnité forfaitaire de connexion et garantir le respect effectif du repos légal hebdomadaire.",
      actionTab: "news"
    }
  ];

  // Défilement automatique du flash info toutes les 4,5 secondes (en pause si l'utilisateur survole)
  useEffect(() => {
    if (isFlashPaused) return;
    const interval = setInterval(() => {
      setActiveFlashIndex((prev) => (prev < flashLegalNews.length - 1 ? prev + 1 : 0));
    }, 4500);
    return () => clearInterval(interval);
  }, [isFlashPaused, flashLegalNews.length]);

  // Données de parité avec la version Mobile (Côte d'Ivoire)
  const [mobileNews] = useState([
    {
      id: 1,
      title: "Réforme du SMIG et revalorisation des salaires minima conventionnels en Côte d'Ivoire",
      category: "LÉGISLATION",
      date: "14 Octobre 2026",
      source: "Ministère de l'Emploi et de la Protection Sociale",
      tagClass: "legislation",
      excerpt: "Application stricte du nouveau barème du SMIG fixé à 75 000 FCFA et impact direct sur la grille salariale interprofessionnelle en entreprise.",
      url: "https://travail.gouv.ci"
    },
    {
      id: 2,
      title: "Dématérialisation des déclarations sociales CNPS pour les entreprises de plus de 10 salariés",
      category: "ÉCONOMIE & SOCIAL",
      date: "08 Octobre 2026",
      source: "Caisse Nationale de Prévoyance Sociale (CNPS)",
      tagClass: "social",
      excerpt: "Toutes les cotisations retraite, accidents du travail et prestations familiales doivent désormais être certifiées via le portail e-CNPS.",
      url: "https://cnps.ci"
    },
    {
      id: 3,
      title: "Portée de l'article 18 du Code du Travail : Plafond des 20 mois de dommages et intérêts",
      category: "JURISPRUDENCE",
      date: "02 Octobre 2026",
      source: "Cour d'Appel d'Abidjan - Chambre Sociale",
      tagClass: "jurisprudence",
      excerpt: "Clarification de l'indemnisation pour licenciement sans cause réelle et sérieuse : la limite maximale impérative de 20 mois de salaire brut.",
      url: "https://justice.gouv.ci"
    },
    {
      id: 4,
      title: "Réglementation du télétravail et droit à la déconnexion dans les conventions sectorielles",
      category: "LÉGISLATION",
      date: "26 Septembre 2026",
      source: "Commission Mixte Paritaire CGECI - FESACI",
      tagClass: "legislation",
      excerpt: "Intégration d'un avenant cadre imposant la prise en charge des frais professionnels et le respect strict du temps de repos hebdomadaire.",
      url: "https://cgeci.com"
    }
  ]);

  const [mobileResources, setMobileResources] = useState([
    {
      id: 1,
      title: "Code du Travail Ivoirien (Loi n° 2015-532)",
      type: "Loi Fondamentale",
      articlesCount: "428 articles",
      status: "En vigueur",
      category: "Travail & Emploi",
      desc: "Texte de référence régissant les relations individuelles et collectives de travail, les contrats (CDD, CDI), le préavis, les congés et les procédures de rupture en Côte d'Ivoire.",
      nodes: [
        {
          id: 101,
          title: "Livre I : Dispositions Générales",
          articles: [
            {
              id: 1001,
              number: "Article 1",
              title: "Champ d'application",
              content: "Le présent Code est applicable à tous les travailleurs et aux employeurs exerçant leur activité professionnelle en Côte d'Ivoire. Est considérée comme travailleur toute personne qui s'est engagée à mettre son activité professionnelle, moyennant rémunération, sous la direction et l'autorité d'une autre personne physique ou morale."
            },
            {
              id: 1002,
              number: "Article 2",
              title: "Interdiction du travail forcé",
              content: "Le travail forcé ou obligatoire est interdit de façon absolue. Le terme travail forcé désigne tout travail ou service exigé d'un individu sous la menace d'une peine quelconque et pour lequel ledit individu ne s'est pas offert de plein gré."
            }
          ]
        },
        {
          id: 102,
          title: "Livre II : Du Contrat de Travail",
          articles: [
            {
              id: 1003,
              number: "Article 14.1",
              title: "Formation et conclusion",
              content: "Les contrats de travail sont passés librement. Ils peuvent être conclus pour une durée déterminée ou pour une durée indéterminée. Tout contrat de travail conclu pour une durée déterminée doit faire l'objet d'un écrit."
            },
            {
              id: 1004,
              number: "Article 18",
              title: "Rupture abusive et indemnisation",
              content: "Les ruptures abusives des contrats de travail ouvrent droit à des dommages et intérêts. La juridiction compétente constate l'abus par une enquête sur les causes et les circonstances de la rupture. Le montant des dommages et intérêts ne peut en aucun cas être inférieur au montant des salaires des trois derniers mois ni supérieur à vingt mois de salaire brut du travailleur."
            }
          ]
        },
        {
          id: 103,
          title: "Livre III : Salaire & Rémunération",
          articles: [
            {
              id: 1005,
              number: "Article 31",
              title: "Salaire minimum interprofessionnel garanti (SMIG)",
              content: "Un salaire minimum interprofessionnel garanti est fixé par décret pris en Conseil des ministres, après avis de la Commission Consultative du Travail. Aucun travailleur ne peut être rémunéré à un taux inférieur au SMIG en vigueur."
            }
          ]
        }
      ]
    },
    {
      id: 2,
      title: "Convention Collective Interprofessionnelle (CCIB)",
      type: "Convention Cadre",
      articlesCount: "86 articles",
      status: "En vigueur",
      category: "Conventions",
      desc: "Accords paritaires entre organisations d'employeurs et syndicats de travailleurs. Fixe les coefficients hiérarchiques, les congés d'ancienneté et les indemnités de rupture.",
      nodes: [
        {
          id: 201,
          title: "Titre III : Rupture du contrat",
          articles: [
            {
              id: 2001,
              number: "Article 36",
              title: "Indemnité de licenciement conventionnelle",
              content: "Il est alloué au travailleur licencié qui compte au moins une année d'ancienneté dans l'entreprise, une indemnité de licenciement distincte du préavis. Cette indemnité est représentée pour chaque année de présence par un pourcentage déterminé du salaire global moyen des douze derniers mois : 30% pour les 5 premières années, 35% pour la période de la 6e à la 10e année, et 40% pour les années au-delà de la 10e année."
            },
            {
              id: 2002,
              number: "Article 38",
              title: "Durée et exécution du préavis",
              content: "La durée du préavis de rupture est fixée pour les employés à un mois en deçà de six ans d'ancienneté, et à deux mois au-delà. Pour les cadres et assimilés, le préavis réciproque est impérativement fixé à trois mois quel que soit leur temps de service."
            }
          ]
        }
      ]
    },
    {
      id: 3,
      title: "Code de Prévoyance Sociale (Loi n° 99-477)",
      type: "Code Spécialisé",
      articlesCount: "194 articles",
      status: "En vigueur",
      category: "Sécurité Sociale",
      desc: "Régime général de prévoyance sociale : prestations familiales, assurance vieillesse (retraite CNPS), invalidité, décès, accidents du travail et maladies professionnelles.",
      nodes: [
        {
          id: 301,
          title: "Branche Retraite & Vieillesse",
          articles: [
            {
              id: 3001,
              number: "Article 42",
              title: "Droit à la pension de retraite",
              content: "Le travailleur salarié affilié à la Caisse Nationale de Prévoyance Sociale (CNPS) acquiert un droit à la pension de retraite dès lors qu'il a accompli au moins quinze années d'immatriculation et cotisé pendant un minimum de 180 mois."
            }
          ]
        }
      ]
    },
    {
      id: 4,
      title: "Décret n° 96-200 relatif aux indemnités de licenciement",
      type: "Décret d'application",
      articlesCount: "12 articles",
      status: "En vigueur",
      category: "Indemnités",
      desc: "Modalités d'application des pourcentages par tranches d'ancienneté : 30% (années 1-5), 35% (années 6-10) et 40% (au-delà de 10 ans).",
      nodes: [
        {
          id: 401,
          title: "Règles d'assiette et calcul",
          articles: [
            {
              id: 4001,
              number: "Article 2",
              title: "Salaire de référence",
              content: "Le salaire servant de base au calcul de l'indemnité est le salaire moyen mensuel brut des douze derniers mois précédant la notification du licenciement, y compris tous les avantages contractuels en espèces ou en nature ayant le caractère de rémunération."
            }
          ]
        }
      ]
    },
    {
      id: 5,
      title: "Décret n° 96-201 relatif aux durées et dispenses de préavis",
      type: "Décret d'application",
      articlesCount: "9 articles",
      status: "En vigueur",
      category: "Préavis",
      desc: "Délais légaux de préavis selon la qualification (ouvriers, employés, agents de maîtrise, cadres) et conditions de l'indemnité compensatrice.",
      nodes: [
        {
          id: 501,
          title: "Dispense et indemnité compensatrice",
          articles: [
            {
              id: 5001,
              number: "Article 3",
              title: "Inobservation du préavis",
              content: "En cas d'inobservation du délai de préavis par la partie qui prend l'initiative de la rupture, celle-ci est tenue de verser à l'autre partie une indemnité compensatrice égale au montant de la rémunération et des avantages de toute nature dont aurait bénéficié le travailleur durant le préavis effectif."
            }
          ]
        }
      ]
    }
  ]);

  // Synchronisation avec l'API commune Backend (Strapi / Laravel)
  useEffect(() => {
    const syncBackendData = async () => {
      try {
        const res = await fetch('https://socialeg-backend-laravel.onrender.com/api/news', {
          headers: { 'Accept': 'application/json' },
          signal: AbortSignal.timeout(4000)
        });
        if (res.ok) {
          const json = await res.json();
          if (json.data && Array.isArray(json.data) && json.data.length > 0) {
            console.log('Synchronisation réussie avec la base de données Socialeg backend');
          }
        }
      } catch (e) {
        // Mode résilient : fallback gracieux sans bloquer l'interface
        console.info('Utilisation du cache certifié Socialeg (serveur distant au repos ou hors ligne)');
      }
    };
    syncBackendData();
  }, []);

  const [mobileAnalyses] = useState([
    {
      id: 1,
      title: "Comment auditer la conformité d'un solde de tout compte (STC) selon la jurisprudence ivoirienne",
      author: "Me Sylvestre Gnahoré",
      role: "Avocat au Barreau de Côte d'Ivoire",
      readTime: "8 min de lecture",
      date: "12 Octobre 2026",
      tag: "Audit Social",
      summary: "Une analyse pratique des 4 piliers du STC : calcul des tranches d'indemnité de licenciement, indemnité compensatrice de congés à 2,2j/mois, préavis et salaire de présence."
    },
    {
      id: 2,
      title: "La rupture conventionnelle en droit ivoirien : pièges procéduraux et homologation",
      author: "Aminata Traoré",
      role: "Consultante Senior Droit Social & RH",
      readTime: "6 min de lecture",
      date: "05 Octobre 2026",
      tag: "Procédure RH",
      summary: "Décryptage des conditions de validité du consentement mutuel, du plancher indemnitaire obligatoire et du rôle de l'Inspection du Travail."
    },
    {
      id: 3,
      title: "CDD d'usage vs CDD à terme précis : limiter les risques de requalification judiciaire",
      author: "Cabinet Juridique Abidjan Conseil",
      role: "Veille Juridique",
      readTime: "11 min de lecture",
      date: "28 Septembre 2026",
      tag: "Contrats de travail",
      summary: "Les critères rigoureux retenus par les tribunaux du travail pour sanctionner la succession abusive de contrats à durée déterminée."
    }
  ]);

  const [mobileTools] = useState([
    {
      id: 1,
      title: "Modèle certifié : Lettre de notification de licenciement",
      type: "MODÈLES & CONTRATS",
      format: "DOCX & PDF",
      downloads: "1 420",
      desc: "Courrier type conforme à l'article 18 du Code du travail, intégrant les motifs précis, la mention du préavis et la convocation à l'entretien préalable."
    },
    {
      id: 2,
      title: "Fiche pratique : Barème d'ancienneté et calcul des congés payés",
      type: "FICHE D'EXPERT",
      format: "Guide PDF",
      downloads: "2 890",
      desc: "Tableau synthétique des majorations de congés pour ancienneté selon la CCIB et formule officielle du salaire journalier moyen (SMM ÷ 30)."
    },
    {
      id: 3,
      title: "Contrat type : CDI pour Cadre supérieur d'entreprise",
      type: "MODÈLES & CONTRATS",
      format: "DOCX",
      downloads: "950",
      desc: "Clauses complètes : période d'essai de 3 mois renouvelable, clause de non-concurrence, clause de mobilité géographique en Côte d'Ivoire."
    },
    {
      id: 4,
      title: "Fiche d'expert : Procédure de licenciement pour motif économique collectif",
      type: "FICHE D'EXPERT",
      format: "Guide PDF",
      downloads: "1 180",
      desc: "Chronologie obligatoire des étapes : consultation des délégués du personnel, saisine de l'Inspection du Travail et critères d'ordre des licenciements."
    }
  ]);

  // Synchronisation automatique des congés : 2,2 jours / mois
  useEffect(() => {
    if (modeCalculCongesAuto) {
      setJoursCongesAcquis(Math.round(moisDepuisDernierConge * 2.2));
    }
  }, [moisDepuisDernierConge, modeCalculCongesAuto]);

  // Synchronisation du dernier mois travaillé avec le salaire de référence
  useEffect(() => {
    if (inclureSalairePresence) {
      setSalairePresenceMontant(salaireBase);
    }
  }, [salaireBase, inclureSalairePresence]);

  // =========================================================================
  // FORMULES LÉGALES DU CALCUL (CONFORME DÉCRETS 96-200/201 & CODE DU TRAVAIL)
  // =========================================================================
  const calculerTranchesLicenciement = () => {
    if (motifDepart === 'demission' || motifDepart === 'faute_lourde') {
      return { t1: 0, t2: 0, t3: 0, total: 0, tranche1Annees: 0, tranche2Annees: 0, tranche3Annees: 0 };
    }

    const tranche1Annees = Math.min(Math.max(ancienneteAnnees, 0), 5);
    const tranche2Annees = Math.min(Math.max(ancienneteAnnees - 5, 0), 5);
    const tranche3Annees = Math.max(ancienneteAnnees - 10, 0);

    const t1 = tranche1Annees * (salaireBase * 0.30);
    const t2 = tranche2Annees * (salaireBase * 0.35);
    const t3 = tranche3Annees * (salaireBase * 0.40);

    return {
      t1: Math.round(t1),
      t2: Math.round(t2),
      t3: Math.round(t3),
      total: Math.round(t1 + t2 + t3),
      tranche1Annees,
      tranche2Annees,
      tranche3Annees
    };
  };

  const tranches = calculerTranchesLicenciement();
  const indemniteLicenciement = tranches.total;

  const calculerIndemnitePreavis = () => {
    if (preavisEffectue === 'oui') return 0;
    if (motifDepart === 'faute_lourde' || motifDepart === 'demission') return 0;
    return Math.round(salaireBase * preavisMois);
  };
  const indemnitePreavis = calculerIndemnitePreavis();

  const salaireJournalier = Math.floor(salaireBase / 30);
  const indemniteCongesPayes = Math.round(salaireJournalier * joursCongesAcquis);
  const salairePresence = inclureSalairePresence ? Number(salairePresenceMontant) : 0;
  const gratification = inclureGratification ? Number(gratificationMontant) : 0;
  const indemnitesAbusives = (estLicenciementAbusif && motifDepart !== 'demission' && motifDepart !== 'faute_lourde')
    ? Math.round(salaireBase * Math.min(Math.max(moisPrejudiceAbusif, 1), 20))
    : 0;

  const totalSTC = salairePresence + indemniteLicenciement + indemnitePreavis + indemniteCongesPayes + gratification + indemnitesAbusives;

  // =========================================================================
  // RACCOURCIS CLAVIER GLOBAUX DU LOGICIEL (NATIVE DESKTOP SHORTCUTS)
  // =========================================================================
  useEffect(() => {
    const handleKeyDown = (e) => {
      const isInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
      const isModifier = e.metaKey || e.ctrlKey;

      // 1. Touche ESC : Fermeture globale des modales, lecteurs et menus
      if (e.key === 'Escape') {
        setIsCmdOpen(false);
        setIsShortcutsModalOpen(false);
        setSelectedDocForReader(null);
        setSelectedArticleForReader(null);
        setIsProfileDropdownOpen(false);
        return;
      }

      // 2. Touche '?' (Shift + /) : Ouvrir le centre d'aide des raccourcis clavier
      if ((e.key === '?' || (e.shiftKey && e.key === '/')) && !isInput) {
        e.preventDefault();
        setIsShortcutsModalOpen((prev) => !prev);
        return;
      }

      // 3. ⌘K ou Ctrl+K : Ouvrir/Fermer la palette de commande universelle
      if (isModifier && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCmdOpen((prev) => !prev);
        return;
      }

      // 4. ⌘B ou Ctrl+B : Basculer / replier la sidebar latérale
      if (isModifier && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setSidebarWidth((prev) => (prev > 0 ? 0 : 260));
        return;
      }

      // 5. ⌘N ou Ctrl+N : Nouveau calcul / simulateur immédiat
      if (isModifier && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setActiveTab('sim-licenciement');
        setCurrentStep(1);
        return;
      }

      // 6. ⌘/ ou Ctrl+/ : Ouvrir l'aide des raccourcis
      if (isModifier && e.key === '/') {
        e.preventDefault();
        setIsShortcutsModalOpen((prev) => !prev);
        return;
      }

      // 7. Navigation par onglets numériques : ⌘1 à ⌘5 (quand on n'est pas dans un champ texte)
      if (isModifier && ['1', '2', '3', '4', '5'].includes(e.key)) {
        e.preventDefault();
        const tabMap = {
          '1': 'hub',
          '2': 'resources',
          '3': 'analyses',
          '4': 'guides',
          '5': 'dossiers'
        };
        const targetTab = tabMap[e.key];
        if (targetTab) {
          setActiveTab(targetTab);
        }
        return;
      }

      // 8. Navigation dans le simulateur pas-à-pas (Alt + ArrowRight / ArrowLeft)
      if (e.altKey && e.key === 'ArrowRight' && activeTab === 'sim-licenciement') {
        e.preventDefault();
        setCurrentStep((s) => Math.min(s + 1, 5));
        return;
      }
      if (e.altKey && e.key === 'ArrowLeft' && activeTab === 'sim-licenciement') {
        e.preventDefault();
        setCurrentStep((s) => Math.max(s - 1, 1));
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab]);

  // Redimensionnement de la sidebar
  const startResizing = (e) => {
    e.preventDefault();
    setIsResizing(true);
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizing) return;
      const newWidth = e.clientX;
      if (newWidth >= 220 && newWidth <= 420) {
        setSidebarWidth(newWidth);
      }
    };
    const handleMouseUp = () => setIsResizing(false);
    if (isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  // Fiches salariés
  const [dossiersSalaries, setDossiersSalaries] = useState([
    { id: 'DOS-2026-081', nom: 'Kouassi Yao', poste: 'Directeur des Opérations', statut: 'Cadre', motif: 'Rupture conventionnelle', total: '4 820 000 FCFA', date: 'Hier', statutBadge: 'Conforme CCIB' },
    { id: 'DOS-2026-079', nom: 'Mireille Bamba', poste: 'Comptable Senior', statut: 'Agent de maîtrise', motif: 'Licenciement économique', total: '2 150 000 FCFA', date: 'Il y a 3 jours', statutBadge: 'Audité' },
    { id: 'DOS-2026-074', nom: 'Amadou Koné', poste: 'Technicien BTP', statut: 'Ouvrier', motif: 'Départ à la retraite', total: '3 375 000 FCFA', date: '12 Octobre', statutBadge: 'Attestation prête' }
  ]);

  // Charger le cas pratique officiel
  const chargerCasPratiqueOfficiel = () => {
    setSalaireBase(475000);
    setAncienneteAnnees(14);
    setStatut('employe');
    setMotifDepart('licenciement');
    setPreavisMois(3);
    setPreavisEffectue('non');
    setMoisDepuisDernierConge(7);
    setModeCalculCongesAuto(false);
    setJoursCongesAcquis(16);
    setInclureSalairePresence(false);
    setInclureGratification(false);
    setEstLicenciementAbusif(false);
    setActiveTab('sim-licenciement');
    setCurrentStep(5); // Afficher directement le résultat complet
  };

  // Liste des étapes du simulateur progressif
  const steps = [
    { number: 1, title: 'Situation' },
    { number: 2, title: 'Rémunération' },
    { number: 3, title: 'Préavis' },
    { number: 4, title: 'Compléments' },
    { number: 5, title: 'Résultat' }
  ];

  return (
    <div className="socialeg-desktop-app">
      {/* ESPACE DE TRAVAIL PRINCIPAL (PLEIN ÉCRAN - DESIGN OFFICIEL MINIMALISTE) */}
      <main className="socialeg-main-viewport">
        
        <div className="socialeg-content-centered" style={{ paddingTop: '28px' }}>
          
          {/* =========================================================================
              BARRE PERMANENTE D'ACTIONS & RECHERCHE (STYLE FRANCE COMPÉTENCES)
             ========================================================================= */}
          <div className="fc-fiche-header">
            <div className="fc-header-single-row">
              {/* Boutons d'accès utilisateur à gauche */}
              <div className="fc-header-user-actions">
                {/* Bouton 1 : Boîte de réception / Messagerie */}
                <button 
                  className="fc-dashed-action-btn"
                  onClick={() => setActiveTab('dossiers')}
                  title="Accéder à ma boîte et dossiers"
                >
                  <Inbox size={14} />
                  <span>Ma Boîte</span>
                  <span className="fc-dashed-badge">{dossiersSalaries.length}</span>
                </button>

                {/* Bouton 2 : Notifications sociales / légales */}
                <button 
                  className="fc-dashed-action-btn"
                  onClick={() => setActiveTab('news')}
                  title="Voir les alertes et réformes récentes"
                >
                  <Bell size={14} />
                  <span>Notifications</span>
                  <span className="fc-dashed-badge">3</span>
                </button>

                {/* Bouton 3 : Connexion ou Profil selon état de connexion */}
                <button 
                  className="fc-dashed-action-btn green"
                  onClick={() => {
                    setActiveTab('dossiers');
                  }}
                  title={isAuthenticated ? "Voir mon Profil" : "Se connecter"}
                >
                  <User size={14} />
                  <span>{isAuthenticated ? 'Profil' : 'Connexion'}</span>
                </button>

                {/* Bouton 4 : Raccourcis Clavier du Logiciel (?) */}
                <button 
                  className="fc-dashed-action-btn"
                  onClick={() => setIsShortcutsModalOpen(true)}
                  title="Raccourcis Clavier du Logiciel (?)"
                  style={{ gap: '6px' }}
                >
                  <Command size={13} />
                  <span>Raccourcis</span>
                  <span className="fc-dashed-badge" style={{ background: '#f1f5f9', color: '#475569', fontWeight: 800 }}>?</span>
                </button>
              </div>

              {/* Zone de recherche à droite avec hauteur cohérente */}
              <div className="fc-search-container-inline">
                <div 
                  className="fc-search-pill" 
                  onClick={() => setIsCmdOpen(true)}
                >
                  <input 
                    type="text" 
                    className="fc-search-pill__input"
                    placeholder="Rechercher une certification, un article du code, une simulation..."
                    readOnly
                  />
                  <span className="fc-search-pill__shortcut">⌘K</span>
                  <button 
                    className="fc-search-pill__submit" 
                    aria-label="Lancer la recherche"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsCmdOpen(true);
                    }}
                  >
                    <Search size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              NAVIGATION SPA CENTRÉE : ONGLETS PRINCIPAUX (COMMENCENT APRÈS LA BARRE)
             ========================================================================= */}
          <div className="fc-breadcrumb-centered" role="navigation" aria-label="Navigation principale">
            <span 
              className={`fc-breadcrumb__link ${activeTab === 'hub' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('hub')}
            >
              Accueil
            </span>
            <span className="fc-breadcrumb__sep">•</span>
            <span 
              className={`fc-breadcrumb__link ${activeTab === 'resources' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('resources')}
            >
              Textes Officiels
            </span>
            <span className="fc-breadcrumb__sep">•</span>
            <span 
              className={`fc-breadcrumb__link ${activeTab === 'analyses' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('analyses')}
            >
              Décryptages
            </span>
            <span className="fc-breadcrumb__sep">•</span>
            <span 
              className={`fc-breadcrumb__link ${activeTab === 'guides' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('guides')}
            >
              Fiches Pratiques
            </span>
          </div>

          {/* =========================================================================
              VUE 1 : PAGE D'ACCUEIL DES SIMULATEURS (HUB STYLE FRANCE COMPÉTENCES PUR)
             ========================================================================= */}
          {activeTab === 'hub' && (
            <div className="tab-fade-in" key="tab-hub" style={{ paddingBottom: '60px' }}>


              {/* 3. ZONE PROFESSIONNELLE FLASH INFO JURIDIQUE IVOIRIEN (DÉFILEMENT AUTOMATIQUE) */}
              <div 
                className="fc-flash-info__wrapper"
                onMouseEnter={() => setIsFlashPaused(true)}
                onMouseLeave={() => setIsFlashPaused(false)}
                title="Défilement automatique (pause au survol)"
              >
                <div className="fc-flash-info">
                  <div className="fc-flash-info__strip"></div>
                  
                  <div className="fc-flash-info__content">
                    {/* En-tête de la zone Flash Info */}
                    <div className="fc-flash-info__header">
                      <div className="fc-flash-badge-row">
                        <span className="fc-flash-pill">
                          <Zap size={13} fill="#4ade80" color="#4ade80" />
                          <span>FLASH</span>
                        </span>
                        <span className="fc-flash-jurisdiction">
                          RÉPUBLIQUE DE CÔTE D'IVOIRE • DROIT SOCIAL & DU TRAVAIL
                        </span>
                      </div>

                      <div className="fc-flash-nav-controls">
                        <span className="fc-flash-counter">
                          {activeFlashIndex + 1} / {flashLegalNews.length}
                        </span>
                        <button 
                          className="fc-flash-arrow-btn"
                          aria-label="Flash précédent"
                          onClick={() => setActiveFlashIndex((prev) => (prev > 0 ? prev - 1 : flashLegalNews.length - 1))}
                        >
                          <ArrowLeft size={13} />
                        </button>
                        <button 
                          className="fc-flash-arrow-btn"
                          aria-label="Flash suivant"
                          onClick={() => setActiveFlashIndex((prev) => (prev < flashLegalNews.length - 1 ? prev + 1 : 0))}
                        >
                          <ArrowRight size={13} />
                        </button>
                      </div>
                    </div>

                    {/* Corps dynamique de l'actualité Flash avec animation de slide de droite à gauche */}
                    <div className="fc-flash-slider-viewport">
                      {(() => {
                        const flash = flashLegalNews[activeFlashIndex];
                        return (
                          <div 
                            className="fc-flash-item-body fc-slide-in-right" 
                            key={`flash-slide-${activeFlashIndex}`}
                          >
                            <div className="fc-flash-meta-line">
                              <span className="fc-flash-tag">{flash.tag}</span>
                              <span className="fc-flash-dot">•</span>
                              <span className="fc-flash-source">{flash.source}</span>
                              <span className="fc-flash-dot">•</span>
                              <span className="fc-flash-date">{flash.date}</span>
                            </div>

                            <h3 
                              className="fc-flash-title"
                              onClick={() => setActiveTab(flash.actionTab)}
                            >
                              {flash.title}
                            </h3>

                            <p className="fc-flash-details">
                              {flash.details}
                            </p>
                          </div>
                        );
                      })()}
                    </div>

                    <div className="fc-flash-footer">
                      <button 
                        className="fc-flash-link-btn"
                        onClick={() => setActiveTab(flashLegalNews[activeFlashIndex].actionTab)}
                      >
                        <span>Consulter le texte de loi & la veille complète</span>
                        <ArrowRight size={13} />
                      </button>
                      
                      <div className="fc-flash-dots-indicator">
                        {flashLegalNews.map((_, idx) => (
                          <span 
                            key={idx}
                            className={`fc-flash-dot-item ${activeFlashIndex === idx ? 'is-active' : ''}`}
                            onClick={() => setActiveFlashIndex(idx)}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. LAYOUT 2 COLONNES (Sommaire interactif à gauche, 8 Blocs/Accordéons à droite) */}
              <div className="fc-certification-layout">
                
                {/* Colonne de gauche : Repères Clés CI, Navigation par Domaines & Accompagnement */}
                <aside className="fc-certification-layout__left">
                  
                  {/* WIDGET 1 : REPÈRES OFFICIELS CÔTE D'IVOIRE */}
                  <div className="sc-key-indicators-card">
                    <div className="sc-card-badge-header">
                      <span className="sc-indicator-pill-badge">
                        <Scale size={11} />
                      </span>
                      <span>Repères Clés CI (2026)</span>
                    </div>

                    <div className="sc-indicator-list">
                      <div className="sc-indicator-item">
                        <span className="sc-indicator-label">SMIG Officiel</span>
                        <span className="sc-indicator-val green">75 000 FCFA</span>
                      </div>
                      <div className="sc-indicator-item">
                        <span className="sc-indicator-label">Plafond Rupture</span>
                        <span className="sc-indicator-val">20 mois max</span>
                      </div>
                      <div className="sc-indicator-item">
                        <span className="sc-indicator-label">Durée Travail</span>
                        <span className="sc-indicator-val">40h / semaine</span>
                      </div>
                      <div className="sc-indicator-item">
                        <span className="sc-indicator-label">Congés Payés</span>
                        <span className="sc-indicator-val">2,2 j / mois</span>
                      </div>
                      <div className="sc-indicator-item">
                        <span className="sc-indicator-label">Plancher CCIB</span>
                        <span className="sc-indicator-val">30% à 40%</span>
                      </div>
                    </div>
                  </div>

                  {/* WIDGET 2 : DOMAINES JURIDIQUES PHARES (Issus du Mobile) */}
                  <nav className="fc-anchors-menu" aria-label="Domaines juridiques">
                    <div className="fc-anchors-menu__header">
                      Domaines & Bibliothèques
                    </div>
                    
                    <a 
                      className={`fc-anchor-link ${activeTab === 'hub' ? 'is-active' : ''}`}
                      onClick={() => setActiveTab('hub')}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Calculator size={15} />
                        <span>Simulateurs Opérationnels</span>
                      </div>
                      <ArrowRight size={13} className="fc-anchor-link__icon" />
                    </a>

                    <a 
                      className="fc-anchor-link"
                      onClick={() => setActiveTab('resources')}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <BookOpen size={15} />
                        <span>Code du Travail 2026</span>
                      </div>
                      <ArrowRight size={13} className="fc-anchor-link__icon" />
                    </a>

                    <a 
                      className="fc-anchor-link"
                      onClick={() => setActiveTab('resources')}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Briefcase size={15} />
                        <span>Convention CCIB Cadre</span>
                      </div>
                      <ArrowRight size={13} className="fc-anchor-link__icon" />
                    </a>

                    <a 
                      className="fc-anchor-link"
                      onClick={() => setActiveTab('resources')}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <ShieldCheck size={15} />
                        <span>Prévoyance & CNPS</span>
                      </div>
                      <ArrowRight size={13} className="fc-anchor-link__icon" />
                    </a>

                    <a 
                      className="fc-anchor-link"
                      onClick={() => setActiveTab('dossiers')}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <FolderOpen size={15} />
                        <span>Ma Boîte ({dossiersSalaries.length})</span>
                      </div>
                      <ArrowRight size={13} className="fc-anchor-link__icon" />
                    </a>
                  </nav>

                  {/* WIDGET 3 : DOSSIERS RÉCENTS & AUDIT RAPIDE */}
                  <div style={{ marginTop: '20px', padding: '18px', background: '#ffffff', border: '1px solid var(--ft-border-subtle)', borderRadius: '14px' }}>
                    <div style={{ fontSize: '13px', fontWeight: 800, color: '#0c0d0e', marginBottom: '6px' }}>
                      Audit & Sécurisation RH
                    </div>
                    <p style={{ fontSize: '12px', color: '#64748b', lineHeight: 1.5, margin: '0 0 14px 0' }}>
                      Vérifiez immédiatement un décompte d'indemnités ou téléchargez un modèle conforme.
                    </p>
                    <button 
                      className="fc-btn-icon-text primary"
                      style={{ width: '100%', justifyContent: 'center' }}
                      onClick={() => { setActiveTab('sim-licenciement'); setCurrentStep(1); }}
                    >
                      <Scale size={14} />
                      <span>Nouveau calcul certifié</span>
                    </button>
                  </div>
                </aside>

                {/* Colonne Centrale : Bento Grid des Simulateurs + Flux d'Actualités & Modèles */}
                <div className="fc-certification-layout__right">

                  {/* SECTION 1 : BENTO DES 4 SIMULATEURS CERTIFIÉS (ISSU DE TOOLS_TAB MOBILE) */}
                  <div>
                    <div className="sc-section-title-row">
                      <div className="sc-section-title-wrap">
                        <div className="sc-section-bar"></div>
                        <h2 className="sc-section-title">Calculs & Simulateurs Métiers Officiels</h2>
                      </div>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: '#64748b' }}>
                        Conforme Loi n° 2015-532 & CCIB
                      </span>
                    </div>

                    <div className="sc-bento-tools-grid">
                      {/* Carte 1 : Indemnités de Licenciement & STC */}
                      <div 
                        className="sc-bento-tool-card"
                        onClick={() => { setActiveTab('sim-licenciement'); setCurrentStep(1); }}
                      >
                        <div>
                          <div className="sc-bento-card-header">
                            <div className="sc-bento-icon-wrapper">
                              <Scale size={20} />
                            </div>
                            <span className="sc-bento-card-badge">Certifié Décret 96-200</span>
                          </div>
                          <h3 className="sc-bento-tool-title">Indemnités de Licenciement & STC</h3>
                          <p className="sc-bento-tool-desc">
                            Décompte complet par tranches d'ancienneté (30%, 35%, 40%), salaire moyen SMM et congés acquis au trentième.
                          </p>
                        </div>
                        <div className="sc-bento-card-action">
                          <span>Démarrer le calcul (5 étapes)</span>
                          <ArrowRight size={14} />
                        </div>
                      </div>

                      {/* Carte 2 : Congés Payés & Gratification */}
                      <div 
                        className="sc-bento-tool-card"
                        onClick={() => { setActiveTab('sim-licenciement'); setCurrentStep(4); }}
                      >
                        <div>
                          <div className="sc-bento-card-header">
                            <div className="sc-bento-icon-wrapper">
                              <Calendar size={20} />
                            </div>
                            <span className="sc-bento-card-badge">2,2 jours / mois</span>
                          </div>
                          <h3 className="sc-bento-tool-title">Congés Payés & Gratification</h3>
                          <p className="sc-bento-tool-desc">
                            Calcul automatisé de l'indemnité compensatrice de congés, majorations d'ancienneté et prorata de gratification.
                          </p>
                        </div>
                        <div className="sc-bento-card-action">
                          <span>Simuler les droits</span>
                          <ArrowRight size={14} />
                        </div>
                      </div>

                      {/* Carte 3 : Préavis & Délais de Rupture */}
                      <div 
                        className="sc-bento-tool-card"
                        onClick={() => { setActiveTab('sim-licenciement'); setCurrentStep(3); }}
                      >
                        <div>
                          <div className="sc-bento-card-header">
                            <div className="sc-bento-icon-wrapper">
                              <Clock size={20} />
                            </div>
                            <span className="sc-bento-card-badge neutral">Art. 38 CCIB</span>
                          </div>
                          <h3 className="sc-bento-tool-title">Préavis Légal & Conventionnel</h3>
                          <p className="sc-bento-tool-desc">
                            Vérification des durées impératives de préavis pour employés, agents de maîtrise et cadres (1 à 3 mois).
                          </p>
                        </div>
                        <div className="sc-bento-card-action">
                          <span>Vérifier le délai</span>
                          <ArrowRight size={14} />
                        </div>
                      </div>

                      {/* Carte 4 : Plafond Licenciement Abusif */}
                      <div 
                        className="sc-bento-tool-card"
                        onClick={() => { setActiveTab('sim-licenciement'); setCurrentStep(5); }}
                      >
                        <div>
                          <div className="sc-bento-card-header">
                            <div className="sc-bento-icon-wrapper">
                              <ShieldCheck size={20} />
                            </div>
                            <span className="sc-bento-card-badge">Plafond 20 Mois</span>
                          </div>
                          <h3 className="sc-bento-tool-title">Riscomètre Rupture Abusive</h3>
                          <p className="sc-bento-tool-desc">
                            Baromètre d'exposition juridique selon l'article 18 du Code du travail et jurisprudence de la Cour d'Appel.
                          </p>
                        </div>
                        <div className="sc-bento-card-action">
                          <span>Évaluer le risque</span>
                          <ArrowRight size={14} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SECTION 2 : DUAL-FEED (ACTUALITÉS & RÉFORMES + FICHES & MODÈLES DU MOBILE) */}
                  <div>
                    <div className="sc-dual-feed-grid">
                      
                      {/* Colonne Gauche : Dernières Réformes & Actualités (mobileNews) */}
                      <div className="sc-feed-column">
                        <div className="sc-section-title-row">
                          <div className="sc-section-title-wrap">
                            <div className="sc-section-bar" style={{ backgroundColor: '#0245a4' }}></div>
                            <h3 className="sc-section-title">Actualités & Réformes CI</h3>
                          </div>
                          <button 
                            className="sc-section-link-more"
                            onClick={() => setActiveTab('news')}
                          >
                            <span>Voir tout</span>
                            <ArrowRight size={13} />
                          </button>
                        </div>

                        {mobileNews.slice(0, 3).map((actu) => (
                          <div 
                            key={actu.id} 
                            className="sc-feed-item-card"
                            onClick={() => setSelectedArticleForReader(actu)}
                          >
                            <div className="sc-feed-tag-row">
                              <span className="sc-feed-tag">{actu.category}</span>
                              <span className="sc-feed-date">{actu.date}</span>
                            </div>
                            <h4 className="sc-feed-title">{actu.title}</h4>
                            <p className="sc-feed-desc">{actu.excerpt}</p>
                          </div>
                        ))}
                      </div>

                      {/* Colonne Droite : Fiches Pratiques & Modèles de Contrats (mobileTools) */}
                      <div className="sc-feed-column">
                        <div className="sc-section-title-row">
                          <div className="sc-section-title-wrap">
                            <div className="sc-section-bar" style={{ backgroundColor: '#059669' }}></div>
                            <h3 className="sc-section-title">Modèles & Guides Pratiques</h3>
                          </div>
                          <button 
                            className="sc-section-link-more"
                            onClick={() => setActiveTab('guides')}
                          >
                            <span>Bibliothèque</span>
                            <ArrowRight size={13} />
                          </button>
                        </div>

                        {mobileTools.slice(0, 3).map((tool) => (
                          <div 
                            key={tool.id} 
                            className="sc-feed-item-card"
                            onClick={() => setActiveTab('guides')}
                          >
                            <div className="sc-feed-tag-row">
                              <span className="sc-feed-tag" style={{ color: '#059669' }}>{tool.type}</span>
                              <span className="sc-feed-date">{tool.format}</span>
                            </div>
                            <h4 className="sc-feed-title">{tool.title}</h4>
                            <p className="sc-feed-desc">{tool.desc}</p>
                          </div>
                        ))}
                      </div>

                    </div>
                  </div>

                  {/* SECTION 3 : ACCORDÉON DÉTAILLÉ DE LÉGITIMITÉ OFFICIELLE */}
                  <div style={{ marginTop: '24px' }}>
                    <div className={`fc-accordion ${openAccordions.anchor1 ? 'is-open' : ''}`} id="anchor1">
                      <button className="fc-accordion__button" onClick={() => toggleAccordion('anchor1')}>
                        <div className="fc-accordion__title-row">
                          <span className="fc-accordion__num">🏛️</span>
                          <span>Autorités de Référence, Textes Officiels & Bases Légales</span>
                        </div>
                        <div className="fc-accordion__toggle-icon">
                          <ChevronDown size={18} />
                        </div>
                      </button>
                      {openAccordions.anchor1 && (
                        <div className="fc-accordion__content">
                          <p style={{ marginBottom: '14px' }}>
                            Les règles de calcul et de conformité Socialeg sont directement issues des textes adoptés par la <strong>République de Côte d'Ivoire</strong> :
                          </p>
                          <div className="fc-table-wrapper">
                            <table className="fc-table fc-table--vertical">
                              <tbody>
                                <tr>
                                  <th>Autorité compétente</th>
                                  <td>Ministère de l'Emploi et de la Protection Sociale (MEPS) / Tribunal du Travail</td>
                                </tr>
                                <tr>
                                  <th>Texte législatif socle</th>
                                  <td>Loi n° 2015-532 du 20 juillet 2015 portant Code du travail</td>
                                </tr>
                                <tr>
                                  <th>Accords conventionnels</th>
                                  <td>Convention Collective Interprofessionnelle du 20 juillet 1977 (CCIB) et avenants</td>
                                </tr>
                                <tr>
                                  <th>Barème d'indemnité</th>
                                  <td>Décret n° 96-200 du 7 mars 1996 (tranches 30%, 35%, 40%)</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}


          {/* =========================================================================
              VUE 2 : PARCOURS PROGRESSIF EN 5 ÉTAPES (SIMULATEUR DE LICENCIEMENT & STC)
             ========================================================================= */}
          {activeTab === 'sim-licenciement' && (
            <div className="tab-fade-in" key={`tab-sim-${currentStep}`}>
              {/* Header avec bouton retour au Hub */}
              <div className="socialeg-seamless-header">
                <div className="socialeg-breadcrumbs-inline">
                  <span className="socialeg-breadcrumb-link" onClick={() => setActiveTab('hub')}>Simulateurs</span>
                  <span>/</span>
                  <span className="socialeg-breadcrumb-active">Indemnités de licenciement</span>
                </div>

                <div className="socialeg-page-title-row">
                  <div>
                    <h1 className="socialeg-page-title">
                      {currentStep === 1 && 'Votre situation professionnelle'}
                      {currentStep === 2 && 'Votre salaire de référence'}
                      {currentStep === 3 && 'Votre préavis de départ'}
                      {currentStep === 4 && 'Éléments complémentaires'}
                      {currentStep === 5 && 'Estimation de vos indemnités'}
                    </h1>
                    <p className="socialeg-page-desc">
                      {currentStep === 1 && 'Précisez le contexte du départ, votre catégorie et vos années de présence dans l\'entreprise.'}
                      {currentStep === 2 && 'Indiquez la rémunération brute servant de base au calcul de vos droits.'}
                      {currentStep === 3 && 'Indiquez si le préavis contractuel a été travaillé ou s\'il donne lieu à indemnité.'}
                      {currentStep === 4 && 'Ajustez les congés payés acquis, le salaire du dernier mois et les éventuelles gratifications.'}
                      {currentStep === 5 && 'Consultez la synthèse officielle certifiée, le détail poste par poste et exportez votre rapport.'}
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button 
                      className="socialeg-btn-pill outline sm"
                      onClick={() => setActiveTab('hub')}
                    >
                      <ArrowLeft size={13} />
                      <span>Catalogue</span>
                    </button>
                    {currentStep === 5 && (
                      <button 
                        className="socialeg-btn-pill primary sm"
                        onClick={() => {
                          alert(`Exportation du rapport certifié :\nTotal des indemnités : ${totalSTC.toLocaleString('fr-FR')} FCFA`);
                        }}
                      >
                        <Download size={13} />
                        <span>Exporter PDF</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Stepper visuel des 5 étapes */}
              <div className="stepper-progress-nav">
                {steps.map((s, index) => {
                  const isActive = currentStep === s.number;
                  const isCompleted = currentStep > s.number;
                  return (
                    <React.Fragment key={s.number}>
                      <div 
                        className={`stepper-step-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                        onClick={() => setCurrentStep(s.number)}
                      >
                        <div className="stepper-step-number">
                          {isCompleted ? <CheckCircle2 size={15} /> : s.number}
                        </div>
                        <span className="step-title">Étape {s.number} : {s.title}</span>
                      </div>
                      {index < steps.length - 1 && <div className="stepper-step-divider" />}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* CONTENU SELON L'ÉTAPE DU STEPPER */}
              <div className="socialeg-card">
                
                {/* ÉTAPE 1 : VOTRE SITUATION */}
                {currentStep === 1 && (
                  <div>
                    <div className="socialeg-form-grid">
                      {/* Motif */}
                      <div className="socialeg-input-group">
                        <label className="socialeg-label">Motif de rupture du contrat</label>
                        <select 
                          className="socialeg-select" 
                          value={motifDepart}
                          onChange={(e) => setMotifDepart(e.target.value)}
                        >
                          <option value="licenciement">Licenciement (Personnel, Économique, Faute sérieuse)</option>
                          <option value="rupture_conventionnelle">Rupture conventionnelle (Accord amiable)</option>
                          <option value="retraite">Départ ou Mise à la Retraite</option>
                          <option value="demission">Démission volontaire du salarié</option>
                          <option value="faute_lourde">Faute lourde (Exclut les indemnités de licenciement)</option>
                        </select>
                        <span className="socialeg-helper-text">
                          {motifDepart === 'licenciement' && 'Ouvre droit à l\'indemnité légale par tranche, au préavis et aux congés.'}
                          {motifDepart === 'demission' && 'Ouvre droit aux congés payés et au dernier mois travaillé, sans indemnité de rupture.'}
                          {motifDepart === 'faute_lourde' && 'Privatif d\'indemnité de préavis et de licenciement.'}
                          {motifDepart === 'rupture_conventionnelle' && 'L\'indemnité ne peut être inférieure au minimum légal de licenciement.'}
                          {motifDepart === 'retraite' && 'Calculé selon le barème de départ à la retraite.'}
                        </span>
                      </div>

                      {/* Statut / Catégorie */}
                      <div className="socialeg-input-group">
                        <label className="socialeg-label">Catégorie professionnelle</label>
                        <select 
                          className="socialeg-select" 
                          value={statut}
                          onChange={(e) => {
                            const newStatut = e.target.value;
                            setStatut(newStatut);
                            if (newStatut === 'cadre') setPreavisMois(3);
                            else if (newStatut === 'employe') setPreavisMois(ancienneteAnnees > 5 ? 2 : 1);
                            else setPreavisMois(1);
                          }}
                        >
                          <option value="cadre">Cadre ou Ingénieur (Préavis d'usage : 3 mois)</option>
                          <option value="employe">Agent de maîtrise / Employé (Comptable, RH, etc.)</option>
                          <option value="ouvrier">Ouvrier qualifié ou personnel d'exécution</option>
                        </select>
                        <span className="socialeg-helper-text">
                          Définit la durée de référence du préavis selon la convention collective.
                        </span>
                      </div>

                      {/* Ancienneté */}
                      <div className="socialeg-input-group">
                        <label className="socialeg-label">Ancienneté dans l'entreprise (en années)</label>
                        <input 
                          type="number" 
                          className="socialeg-input" 
                          min="0"
                          value={ancienneteAnnees}
                          onChange={(e) => setAncienneteAnnees(Number(e.target.value))}
                          placeholder="Ex: 14"
                        />
                        <span className="socialeg-helper-text">
                          Tranches de calcul : 1 à 5 ans (30%), 6 à 10 ans (35%), plus de 10 ans (40%).
                        </span>
                      </div>
                    </div>

                    <div className="socialeg-stepper-footer">
                      <button 
                        className="socialeg-btn-pill outline"
                        onClick={() => setActiveTab('hub')}
                      >
                        Retour aux simulateurs
                      </button>
                      <button 
                        className="socialeg-btn-pill primary"
                        onClick={() => setCurrentStep(2)}
                      >
                        <span>Continuer : Rémunération</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                )}

                {/* ÉTAPE 2 : VOTRE RÉMUNÉRATION */}
                {currentStep === 2 && (
                  <div>
                    <div className="socialeg-form-grid">
                      <div className="socialeg-input-group">
                        <label className="socialeg-label">Salaire mensuel de référence (FCFA)</label>
                        <input 
                          type="number" 
                          className="socialeg-input" 
                          value={salaireBase}
                          onChange={(e) => setSalaireBase(Number(e.target.value))}
                          placeholder="Ex: 475 000"
                        />
                        <span className="socialeg-helper-text">
                          Moyenne brute des 12 derniers mois (ou salaires perçus si ancienneté inférieure).
                        </span>
                      </div>
                    </div>

                    <div style={{ padding: '16px 20px', background: 'var(--ws-stone-bg)', borderRadius: '12px', border: '1px solid var(--ws-stone-border)', marginBottom: '24px' }}>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--ws-text-black)', marginBottom: '4px' }}>
                        💡 Bon à savoir
                      </div>
                      <p style={{ fontSize: '12.5px', color: 'var(--ws-text-muted)', margin: 0, lineHeight: 1.5 }}>
                        Le salaire de référence comprend le salaire de base et les primes contractuelles ayant le caractère de complément de salaire (excluant les remboursements de frais professionnels).
                      </p>
                    </div>

                    <div className="socialeg-stepper-footer">
                      <button 
                        className="socialeg-btn-pill outline"
                        onClick={() => setCurrentStep(1)}
                      >
                        <ArrowLeft size={14} />
                        <span>Précédent</span>
                      </button>
                      <button 
                        className="socialeg-btn-pill primary"
                        onClick={() => setCurrentStep(3)}
                      >
                        <span>Continuer : Préavis</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                )}

                {/* ÉTAPE 3 : VOTRE PRÉAVIS */}
                {currentStep === 3 && (
                  <div>
                    <div className="socialeg-form-grid">
                      <div className="socialeg-input-group">
                        <label className="socialeg-label">Durée du préavis (en mois)</label>
                        <input 
                          type="number" 
                          className="socialeg-input" 
                          value={preavisMois}
                          onChange={(e) => setPreavisMois(Number(e.target.value))}
                          placeholder="Ex: 3"
                        />
                        <span className="socialeg-helper-text">
                          Durée mentionnée au contrat ou définie par la convention collective.
                        </span>
                      </div>

                      <div className="socialeg-input-group">
                        <label className="socialeg-label">Avez-vous effectué votre préavis ?</label>
                        <select 
                          className="socialeg-select" 
                          value={preavisEffectue}
                          onChange={(e) => setPreavisEffectue(e.target.value)}
                        >
                          <option value="non">Non (Indemnité compensatrice due par l'employeur)</option>
                          <option value="oui">Oui (Préavis travaillé et rémunéré)</option>
                        </select>
                        <span className="socialeg-helper-text">
                          Si l'employeur vous dispense du préavis, il est tenu de vous verser l'intégralité de sa rémunération.
                        </span>
                      </div>
                    </div>

                    <div className="socialeg-stepper-footer">
                      <button 
                        className="socialeg-btn-pill outline"
                        onClick={() => setCurrentStep(2)}
                      >
                        <ArrowLeft size={14} />
                        <span>Précédent</span>
                      </button>
                      <button 
                        className="socialeg-btn-pill primary"
                        onClick={() => setCurrentStep(4)}
                      >
                        <span>Continuer : Compléments</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                )}

                {/* ÉTAPE 4 : LES ÉLÉMENTS COMPLÉMENTAIRES */}
                {currentStep === 4 && (
                  <div>
                    <div className="socialeg-form-grid">
                      {/* Congés payés restants */}
                      <div className="socialeg-input-group">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <label className="socialeg-label">Congés payés restants (en jours)</label>
                          <button 
                            style={{ background: 'none', border: 'none', color: '#059669', fontSize: '11.5px', fontWeight: 700, cursor: 'pointer', padding: 0 }}
                            onClick={() => setModeCalculCongesAuto(!modeCalculCongesAuto)}
                          >
                            {modeCalculCongesAuto ? 'Mode manuel' : 'Calcul auto (2,2j/m)'}
                          </button>
                        </div>
                        <input 
                          type="number" 
                          className="socialeg-input" 
                          value={joursCongesAcquis}
                          onChange={(e) => {
                            setModeCalculCongesAuto(false);
                            setJoursCongesAcquis(Number(e.target.value));
                          }}
                        />
                        <span className="socialeg-helper-text">
                          {modeCalculCongesAuto 
                            ? `Estimé à 2,2 jours par mois travaillé (${moisDepuisDernierConge} mois = ${joursCongesAcquis} jours).` 
                            : 'Nombre de jours de congés acquis non encore pris.'}
                        </span>
                      </div>

                      {/* Salaire du dernier mois travaillé */}
                      <div className="socialeg-input-group">
                        <label className="socialeg-label">Salaire du dernier mois travaillé</label>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                          <input 
                            type="checkbox" 
                            id="checkPresenceStep"
                            checked={inclureSalairePresence}
                            onChange={(e) => setInclureSalairePresence(e.target.checked)}
                            style={{ width: '18px', height: '18px', accentColor: 'var(--ws-text-black)' }}
                          />
                          <label htmlFor="checkPresenceStep" style={{ fontSize: '13px', cursor: 'pointer' }}>
                            Inclure dans le calcul du solde
                          </label>
                        </div>
                        {inclureSalairePresence && (
                          <input 
                            type="number" 
                            className="socialeg-input" 
                            value={salairePresenceMontant}
                            onChange={(e) => setSalairePresenceMontant(Number(e.target.value))}
                          />
                        )}
                      </div>
                    </div>

                    {/* SECTION REPLIABLE : OPTIONS AVANCÉES */}
                    <div 
                      className="socialeg-advanced-toggle"
                      onClick={() => setShowAdvancedOptions(!showAdvancedOptions)}
                    >
                      <span>Options complémentaires (Gratification, Licenciement abusif)</span>
                      {showAdvancedOptions ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>

                    {showAdvancedOptions && (
                      <div style={{ padding: '20px', background: 'var(--ws-stone-bg)', borderRadius: '14px', border: '1px solid var(--ws-stone-border)', marginBottom: '24px' }}>
                        <div className="socialeg-form-grid" style={{ marginBottom: 0 }}>
                          
                          {/* Gratification */}
                          <div className="socialeg-input-group">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                              <input 
                                type="checkbox" 
                                id="checkGratifStep"
                                checked={inclureGratification}
                                onChange={(e) => setInclureGratification(e.target.checked)}
                                style={{ width: '16px', height: '16px', accentColor: 'var(--ws-text-black)' }}
                              />
                              <label htmlFor="checkGratifStep" style={{ fontSize: '13px', fontWeight: 700, cursor: 'pointer' }}>
                                Gratification de fin d'année
                              </label>
                            </div>
                            {inclureGratification && (
                              <input 
                                type="number" 
                                className="socialeg-input" 
                                value={gratificationMontant}
                                onChange={(e) => setGratificationMontant(Number(e.target.value))}
                                placeholder="Montant en FCFA"
                              />
                            )}
                            <span className="socialeg-helper-text">
                              Si prévue conventionnellement ou contractuellement.
                            </span>
                          </div>

                          {/* Licenciement abusif */}
                          <div className="socialeg-input-group">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                              <input 
                                type="checkbox" 
                                id="checkAbusifStep"
                                checked={estLicenciementAbusif}
                                onChange={(e) => setEstLicenciementAbusif(e.target.checked)}
                                style={{ width: '16px', height: '16px', accentColor: '#b91c1c' }}
                              />
                              <label htmlFor="checkAbusifStep" style={{ fontSize: '13px', fontWeight: 700, color: estLicenciementAbusif ? '#b91c1c' : 'inherit', cursor: 'pointer' }}>
                                Dommages et intérêts (licenciement abusif)
                              </label>
                            </div>
                            {estLicenciementAbusif && (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <input 
                                  type="number" 
                                  className="socialeg-input" 
                                  min="1" 
                                  max="20"
                                  value={moisPrejudiceAbusif}
                                  onChange={(e) => setMoisPrejudiceAbusif(Number(e.target.value))}
                                  style={{ width: '100px' }}
                                />
                                <span style={{ fontSize: '12px', fontWeight: 700, color: '#b91c1c' }}>
                                  mois (max 20)
                                </span>
                              </div>
                            )}
                            <span className="socialeg-helper-text">
                              Plafond légal : 20 mois de salaire maximum (Art. 18 Loi 2015-532).
                            </span>
                          </div>

                        </div>
                      </div>
                    )}

                    <div className="socialeg-stepper-footer">
                      <button 
                        className="socialeg-btn-pill outline"
                        onClick={() => setCurrentStep(3)}
                      >
                        <ArrowLeft size={14} />
                        <span>Précédent</span>
                      </button>
                      <button 
                        className="socialeg-btn-pill primary"
                        onClick={() => setCurrentStep(5)}
                      >
                        <span>Voir mon estimation</span>
                        <CheckCircle2 size={14} />
                      </button>
                    </div>
                  </div>
                )}

                {/* ÉTAPE 5 : RÉSULTAT DU CALCUL */}
                {currentStep === 5 && (
                  <div>
                    <div className="socialeg-result-box">
                      <div className="socialeg-result-header">
                        <div>
                          <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ws-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                            Montant Total Brut Estimé
                          </div>
                          <div className="socialeg-total-amount">
                            {totalSTC.toLocaleString('fr-FR')} FCFA
                          </div>
                          <div style={{ fontSize: '13px', color: 'var(--ws-text-muted)', marginTop: '4px' }}>
                            Rupture : {motifDepart === 'licenciement' ? 'Licenciement' : (motifDepart === 'rupture_conventionnelle' ? 'Rupture conventionnelle' : (motifDepart === 'demission' ? 'Démission' : 'Départ'))} • Ancienneté : {ancienneteAnnees} ans • Salaire : {salaireBase.toLocaleString('fr-FR')} FCFA
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          <button 
                            className="socialeg-btn-pill primary"
                            onClick={() => {
                              const newDossier = {
                                id: `DOS-2026-0${dossiersSalaries.length + 82}`,
                                nom: 'Salarié Simulation',
                                poste: statut === 'cadre' ? 'Cadre d\'entreprise' : 'Agent / Collaborateur',
                                statut: statut === 'cadre' ? 'Cadre' : 'Employé',
                                motif: motifDepart === 'licenciement' ? 'Licenciement' : 'Rupture',
                                total: `${totalSTC.toLocaleString('fr-FR')} FCFA`,
                                date: "À l'instant",
                                statutBadge: 'Conforme CCIB & Loi 2015'
                              };
                              setDossiersSalaries([newDossier, ...dossiersSalaries]);
                              alert(`Dossier enregistré sous la référence ${newDossier.id} !`);
                            }}
                          >
                            <CheckCircle2 size={14} />
                            <span>Enregistrer ce calcul</span>
                          </button>
                        </div>
                      </div>

                      {/* DÉCOMPOSITION POSTE PAR POSTE */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        
                        {/* 1. Indemnité de licenciement */}
                        <div className="socialeg-breakdown-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                              <strong>1. Indemnité légale de licenciement</strong> ({ancienneteAnnees} ans d'ancienneté)
                            </div>
                            <span style={{ fontWeight: 800, color: 'var(--ws-text-black)', fontSize: '15px' }}>
                              {indemniteLicenciement.toLocaleString('fr-FR')} FCFA
                            </span>
                          </div>

                          {/* Détail des 3 tranches */}
                          {ancienneteAnnees > 0 && motifDepart !== 'demission' && motifDepart !== 'faute_lourde' && (
                            <div style={{ margin: '8px 0 4px 16px', padding: '10px 14px', background: 'rgba(255, 255, 255, 0.7)', borderRadius: '10px', fontSize: '12.5px', color: '#475569', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>• 1re à 5e année (30%) : {salaireBase.toLocaleString('fr-FR')} × 30% × {tranches.tranche1Annees} an(s) =</span>
                                <span style={{ fontWeight: 600 }}>{tranches.t1.toLocaleString('fr-FR')} FCFA</span>
                              </div>
                              {tranches.tranche2Annees > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                  <span>• 6e à 10e année (35%) : {salaireBase.toLocaleString('fr-FR')} × 35% × {tranches.tranche2Annees} an(s) =</span>
                                  <span style={{ fontWeight: 600 }}>{tranches.t2.toLocaleString('fr-FR')} FCFA</span>
                                </div>
                              )}
                              {tranches.tranche3Annees > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                  <span>• Au-delà de la 10e année (40%) : {salaireBase.toLocaleString('fr-FR')} × 40% × {tranches.tranche3Annees} an(s) =</span>
                                  <span style={{ fontWeight: 600 }}>{tranches.t3.toLocaleString('fr-FR')} FCFA</span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {/* 2. Préavis */}
                        <div className="socialeg-breakdown-row">
                          <div>
                            <strong>2. Indemnité compensatrice de préavis</strong> ({preavisEffectue === 'non' ? `${preavisMois} mois non travaillés` : 'Préavis effectué'})
                          </div>
                          <span style={{ fontWeight: 700, color: 'var(--ws-text-black)' }}>
                            {indemnitePreavis.toLocaleString('fr-FR')} FCFA
                          </span>
                        </div>

                        {/* 3. Congés payés */}
                        <div className="socialeg-breakdown-row">
                          <div>
                            <strong>3. Indemnité compensatrice de congés payés</strong> ({joursCongesAcquis} jours restants)
                          </div>
                          <span style={{ fontWeight: 700, color: 'var(--ws-text-black)' }}>
                            {indemniteCongesPayes.toLocaleString('fr-FR')} FCFA
                          </span>
                        </div>

                        {/* 4. Dernier salaire */}
                        {inclureSalairePresence && (
                          <div className="socialeg-breakdown-row">
                            <div>
                              <strong>4. Salaire du dernier mois travaillé</strong> (présence effective)
                            </div>
                            <span style={{ fontWeight: 700, color: 'var(--ws-text-black)' }}>
                              {salairePresence.toLocaleString('fr-FR')} FCFA
                            </span>
                          </div>
                        )}

                        {/* 5. Gratification */}
                        {inclureGratification && (
                          <div className="socialeg-breakdown-row">
                            <div>
                              <strong>5. Gratification annuelle</strong>
                            </div>
                            <span style={{ fontWeight: 700, color: 'var(--ws-text-black)' }}>
                              {gratification.toLocaleString('fr-FR')} FCFA
                            </span>
                          </div>
                        )}

                        {/* 6. Dommages et intérêts */}
                        {estLicenciementAbusif && (
                          <div className="socialeg-breakdown-row">
                            <div style={{ color: '#b91c1c' }}>
                              <strong>6. Dommages & intérêts pour licenciement abusif</strong> ({moisPrejudiceAbusif} mois accordés)
                            </div>
                            <span style={{ fontWeight: 800, color: '#b91c1c' }}>
                              {indemnitesAbusives.toLocaleString('fr-FR')} FCFA
                            </span>
                          </div>
                        )}

                      </div>
                    </div>

                    <div className="socialeg-stepper-footer">
                      <button 
                        className="socialeg-btn-pill outline"
                        onClick={() => setCurrentStep(4)}
                      >
                        <ArrowLeft size={14} />
                        <span>Modifier les paramètres</span>
                      </button>
                      <button 
                        className="socialeg-btn-pill"
                        onClick={() => { setActiveTab('hub'); setCurrentStep(1); }}
                      >
                        <span>Retour au catalogue</span>
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* =========================================================================
              VUE 3 : DOSSIERS & SIMULATIONS RÉCENTES
             ========================================================================= */}
          {activeTab === 'dossiers' && (
            <div className="tab-fade-in" key="tab-dossiers">
              <div className="socialeg-seamless-header">
                <div className="socialeg-breadcrumbs-inline">
                  <span className="socialeg-breadcrumb-link" onClick={() => setActiveTab('hub')}>Socialeg</span>
                  <span>/</span>
                  <span className="socialeg-breadcrumb-active">Dossiers Salariés & Calculs Validés</span>
                </div>

                <div className="socialeg-page-title-row">
                  <div>
                    <h1 className="socialeg-page-title">Historique des calculs & dossiers certifiés</h1>
                    <p className="socialeg-page-desc">
                      Retrouvez l'ensemble des simulations validées, attestations de conformité et décomptes de solde de tout compte.
                    </p>
                  </div>

                  <button 
                    className="socialeg-btn-pill primary sm"
                    onClick={() => { setActiveTab('sim-licenciement'); setCurrentStep(1); }}
                  >
                    <Plus size={14} />
                    <span>Nouveau Calcul</span>
                  </button>
                </div>
              </div>

              <div className="socialeg-table-card">
                <table className="socialeg-table">
                  <thead>
                    <tr>
                      <th>Identifiant Dossier</th>
                      <th>Salarié</th>
                      <th>Poste & Statut</th>
                      <th>Motif Rupture</th>
                      <th>Montant Validé</th>
                      <th>Conformité</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dossiersSalaries.map((d) => (
                      <tr key={d.id}>
                        <td style={{ fontWeight: 700, color: 'var(--ws-text-black)' }}>{d.id}</td>
                        <td style={{ fontWeight: 600 }}>{d.nom}</td>
                        <td>{d.poste} ({d.statut})</td>
                        <td>{d.motif}</td>
                        <td style={{ fontWeight: 800, color: 'var(--ws-text-black)' }}>{d.total}</td>
                        <td>
                          <span className="socialeg-status-pill success">
                            <CheckCircle2 size={12} />
                            {d.statutBadge}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* =========================================================================
              VUE MOBILE 1 : ACTUALITÉS & VEILLE JURIDIQUE
             ========================================================================= */}
          {/* =========================================================================
              VUE 1 : ACTUALITÉS & VEILLE JURIDIQUE
             ========================================================================= */}
          {activeTab === 'news' && (
            <div className="tab-fade-in" key="tab-news">
              <div className="socialeg-seamless-header">
                <div className="socialeg-breadcrumbs-inline">
                  <span className="socialeg-breadcrumb-link" onClick={() => setActiveTab('hub')}>Socialeg</span>
                  <span>/</span>
                  <span className="socialeg-breadcrumb-active">Actualités & Veille Juridique</span>
                </div>

                <div className="socialeg-page-title-row">
                  <div>
                    <h1 className="socialeg-page-title">Actualités sociales & Réformes</h1>
                    <p className="socialeg-page-desc">
                      Veille juridique quotidienne en Côte d'Ivoire : Code du travail, réformes CNPS, SMIG et décisions jurisprudentielles.
                    </p>
                  </div>
                </div>
              </div>

              {/* Barre de recherche et filtres */}
              <div className="mobile-features-toolbar">
                <div className="mobile-features-search">
                  <Search size={16} />
                  <input 
                    type="text" 
                    placeholder="Filtrer les actualités juridiques..." 
                    value={mobileSearch}
                    onChange={(e) => setMobileSearch(e.target.value)}
                  />
                </div>

                <div className="mobile-filter-pills">
                  {['TOUT', 'LÉGISLATION', 'ÉCONOMIE & SOCIAL', 'JURISPRUDENCE'].map((cat) => (
                    <button
                      key={cat}
                      className={`filter-pill ${mobileNewsFilter === cat ? 'active' : ''}`}
                      onClick={() => setMobileNewsFilter(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Disposition 2 colonnes avec barre latérale contextuelle droite */}
              <div className="mobile-section-layout">
                {/* Colonne Principale : Grille des actualités */}
                <div className="mobile-main-column">
                  <div className="mobile-content-grid">
                    {mobileNews
                      .filter(n => mobileNewsFilter === 'TOUT' || n.category === mobileNewsFilter)
                      .filter(n => n.title.toLowerCase().includes(mobileSearch.toLowerCase()) || n.excerpt.toLowerCase().includes(mobileSearch.toLowerCase()))
                      .map((actu) => (
                        <div 
                          key={actu.id} 
                          className="mobile-feature-card"
                          onClick={() => setSelectedArticleForReader(actu)}
                        >
                          <div>
                            <span className={`mobile-card-tag ${actu.tagClass}`}>
                              {actu.category}
                            </span>
                            <h3 className="mobile-card-title">{actu.title}</h3>
                            <p className="mobile-card-desc">{actu.excerpt}</p>
                          </div>
                          <div className="mobile-card-meta">
                            <span>{actu.date} • {actu.source}</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--ft-blue-primary)', fontWeight: 600 }}>
                              Consulter <ArrowRight size={13} />
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Colonne Droite Contextuelle */}
                <aside className="mobile-context-sidebar">
                  <div className="context-widget-card">
                    <div className="context-widget-title">
                      <Sparkles size={16} color="var(--ft-blue-primary)" />
                      <span>Points Clés du Mois</span>
                    </div>
                    <div className="context-quick-list">
                      <div className="context-quick-item" onClick={() => { setActiveTab('sim-licenciement'); setCurrentStep(1); }}>
                        <div>
                          <strong>Nouveau SMIG : 75 000 FCFA</strong>
                          <span>Impact direct sur le calcul des indemnités de rupture et cotisations.</span>
                        </div>
                      </div>
                      <div className="context-quick-item" onClick={() => setActiveTab('resources')}>
                        <div>
                          <strong>Plafond des 20 mois</strong>
                          <span>Art. 18 Loi 2015-532 : limite impérative des dommages et intérêts pour rupture abusive.</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="context-widget-card">
                    <div className="context-widget-title">
                      <Scale size={16} color="var(--ft-blue-primary)" />
                      <span>Accès Rapide Simulateur</span>
                    </div>
                    <p style={{ fontSize: '12.5px', color: 'var(--ft-text-muted)', lineHeight: '1.45', marginBottom: '14px' }}>
                      Évaluez l'impact financier d'une rupture selon les décrets 96-200 et la convention CCIB.
                    </p>
                    <button 
                      className="socialeg-btn-pill primary sm" 
                      style={{ width: '100%', justifyContent: 'center' }}
                      onClick={() => { setActiveTab('sim-licenciement'); setCurrentStep(1); }}
                    >
                      <span>Lancer une simulation</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </aside>
              </div>
            </div>
          )}

          {/* =========================================================================
              VUE 2 : TEXTES DE LOIS & CODES IVOIRIENS
             ========================================================================= */}
          {activeTab === 'resources' && (
            <div className="tab-fade-in" key="tab-resources">
              {/* En-tête Cockpit & Fil d'Ariane */}
              <div className="socialeg-seamless-header">
                <div className="socialeg-breadcrumbs-inline">
                  <span className="socialeg-breadcrumb-link" onClick={() => setActiveTab('hub')}>Socialeg</span>
                  <span>/</span>
                  <span className="socialeg-breadcrumb-active">Textes Officiels & Codes</span>
                </div>

                <div className="socialeg-page-title-row">
                  <div>
                    <h1 className="socialeg-page-title">Corpus Juridique Officiel de Côte d'Ivoire</h1>
                    <p className="socialeg-page-desc">
                      Base légale exhaustive et certifiée : Code du travail, CCIB, Code de prévoyance sociale (CNPS) et décrets d'application.
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, padding: '5px 12px', borderRadius: '6px', background: '#eef4fc', color: '#0245a4' }}>
                      <ShieldCheck size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />
                      Textes Consolidés 2026
                    </span>
                  </div>
                </div>
              </div>

              {/* Disposition en 2 colonnes Cockpit (Sidebar gauche d'orientation + Centre d'action) */}
              <div className="sc-cockpit-layout">
                {/* Colonne Gauche : Navigation Thématique & Indicateurs Légaux Clés */}
                <aside className="sc-cockpit-sidebar">
                  {/* Widget 1 : Sélecteur de Domaines Juridiques (Parité Mobile) */}
                  <div className="sc-sidebar-widget">
                    <div className="sc-widget-header">
                      <Layers size={16} />
                      <span>Domaines Juridiques</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {[
                        { id: 'travail', name: 'Droit du Travail', icon: Briefcase, count: '3 textes', color: '#0245a4' },
                        { id: 'prevoyance', name: 'Prévoyance Sociale', icon: ShieldCheck, count: '1 code', color: '#10b981' },
                        { id: 'fiscalite', name: 'Fiscalité Sociale & Paie', icon: Calculator, count: '2 décrets', color: '#f59e0b' }
                      ].map((dom) => {
                        const IconComp = dom.icon;
                        const isSelected = selectedLegalDomain === dom.id;
                        return (
                          <div
                            key={dom.id}
                            className={`sc-domain-selector-card ${isSelected ? 'is-active' : ''}`}
                            style={{ padding: '12px 14px', borderRadius: '10px' }}
                            onClick={() => {
                              setSelectedLegalDomain(dom.id);
                              if (dom.id === 'travail') setMobileResourcesFilter('Travail & Emploi');
                              else if (dom.id === 'prevoyance') setMobileResourcesFilter('Sécurité Sociale');
                              else setMobileResourcesFilter('TOUT');
                            }}
                          >
                            <div className="sc-domain-icon-box" style={{ width: '36px', height: '36px', background: `${dom.color}15`, color: dom.color }}>
                              <IconComp size={18} />
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ fontSize: '13.5px', fontWeight: 800, color: isSelected ? '#0245a4' : '#0c0d0e' }}>
                                {dom.name}
                              </div>
                              <div style={{ fontSize: '11px', color: '#64748b' }}>
                                {dom.count}
                              </div>
                            </div>
                            {isSelected && (
                              <CheckCircle2 size={16} color="#0245a4" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Widget 2 : Raccourcis Normatifs & Hiérarchie des Normes */}
                  <div className="sc-sidebar-widget">
                    <div className="sc-widget-header">
                      <Scale size={16} />
                      <span>Hiérarchie des Normes</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '12.5px' }}>
                      <div style={{ padding: '8px 10px', background: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #0245a4' }}>
                        <strong style={{ color: '#0c0d0e', display: 'block' }}>1. Lois Fondamentales</strong>
                        <span style={{ color: '#64748b', fontSize: '11.5px' }}>Loi n° 2015-532 (Code du Travail)</span>
                      </div>
                      <div style={{ padding: '8px 10px', background: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #10b981' }}>
                        <strong style={{ color: '#0c0d0e', display: 'block' }}>2. Conventions Collectives</strong>
                        <span style={{ color: '#64748b', fontSize: '11.5px' }}>CCIB du 19 juillet 1977</span>
                      </div>
                      <div style={{ padding: '8px 10px', background: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #f59e0b' }}>
                        <strong style={{ color: '#0c0d0e', display: 'block' }}>3. Décrets d'Application</strong>
                        <span style={{ color: '#64748b', fontSize: '11.5px' }}>Décrets 96-200 et 96-201</span>
                      </div>
                    </div>
                  </div>

                  {/* Widget 3 : Veille Récemment Consultés */}
                  <div className="sc-sidebar-widget">
                    <div className="sc-widget-header">
                      <Clock size={16} />
                      <span>Articles Fréquemment Cités</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {[
                        { num: 'Art. 18', text: 'Licenciement abusif (plafond 20 mois)', doc: 'Code du Travail' },
                        { num: 'Art. 36', text: 'Barème indemnité licenciement (30%-40%)', doc: 'CCIB 1977' },
                        { num: 'Art. 38', text: 'Délais de préavis cadres & employés', doc: 'CCIB 1977' }
                      ].map((item, idx) => (
                        <div 
                          key={idx}
                          style={{ padding: '8px 10px', borderRadius: '6px', background: '#ffffff', border: '1px solid #f1f5f9', cursor: 'pointer' }}
                          onClick={() => {
                            const res = mobileResources[0];
                            setSelectedDocForReader(res);
                            setReaderActiveNodeId(res.nodes?.[0]?.id || null);
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2px' }}>
                            <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#0245a4' }}>{item.num}</span>
                            <span style={{ fontSize: '10.5px', color: '#94a3b8' }}>{item.doc}</span>
                          </div>
                          <p style={{ fontSize: '11.5px', color: '#475569', margin: 0, lineHeight: 1.3 }}>{item.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </aside>

                {/* Colonne Centrale : Moteur de Recherche, Filtres & Cartes Juridiques */}
                <main className="sc-cockpit-main">
                  {/* Barre d'outils de recherche intégrée */}
                  <div className="mobile-features-toolbar" style={{ margin: 0 }}>
                    <div className="mobile-features-search" style={{ flex: 1 }}>
                      <Search size={16} />
                      <input 
                        type="text" 
                        placeholder="Rechercher un mot-clé (ex: préavis, faute lourde, CNPS, indemnité)..." 
                        value={mobileSearch}
                        onChange={(e) => setMobileSearch(e.target.value)}
                      />
                      {mobileSearch && (
                        <button 
                          onClick={() => setMobileSearch('')} 
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: '0 4px' }}
                        >
                          <X size={14} />
                        </button>
                      )}
                    </div>

                    <div className="mobile-filter-pills">
                      {['TOUT', 'Travail & Emploi', 'Conventions', 'Sécurité Sociale', 'Indemnités', 'Préavis'].map((cat) => (
                        <button
                          key={cat}
                          className={`filter-pill ${mobileResourcesFilter === cat ? 'active' : ''}`}
                          onClick={() => setMobileResourcesFilter(cat)}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bannière Domaine Actif */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 18px', background: '#ffffff', borderRadius: '10px', border: '1px solid var(--ft-border-subtle)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <BookOpen size={18} color="#0245a4" />
                      <span style={{ fontSize: '13.5px', fontWeight: 700, color: '#0c0d0e' }}>
                        {mobileResourcesFilter === 'TOUT' ? 'Tous les textes et codes répertoriés' : `Filtre actif : ${mobileResourcesFilter}`}
                      </span>
                    </div>
                    <span style={{ fontSize: '12px', color: '#64748b' }}>
                      {mobileResources
                        .filter(r => mobileResourcesFilter === 'TOUT' || r.category === mobileResourcesFilter)
                        .filter(r => r.title.toLowerCase().includes(mobileSearch.toLowerCase()) || r.desc.toLowerCase().includes(mobileSearch.toLowerCase()))
                        .length} document(s) disponible(s)
                    </span>
                  </div>

                  {/* Liste des Cartes Légales avec Aperçu des Livres / Chapitres */}
                  <div className="sc-legal-cards-grid">
                    {mobileResources
                      .filter(r => mobileResourcesFilter === 'TOUT' || r.category === mobileResourcesFilter)
                      .filter(r => r.title.toLowerCase().includes(mobileSearch.toLowerCase()) || r.desc.toLowerCase().includes(mobileSearch.toLowerCase()))
                      .map((res) => {
                        const isCode = res.type.includes('Code') || res.type.includes('Loi');
                        const isConvention = res.type.includes('Convention');
                        const badgeClass = isCode ? 'code' : isConvention ? 'convention' : 'decret';

                        return (
                          <div 
                            key={res.id} 
                            className="sc-legal-doc-card"
                            onClick={() => {
                              setSelectedDocForReader(res);
                              setReaderActiveNodeId(res.nodes?.[0]?.id || null);
                            }}
                          >
                            <div className="sc-legal-doc-header">
                              <div className="sc-legal-doc-main">
                                <div className="sc-legal-doc-icon">
                                  {isCode ? <BookOpen size={22} /> : isConvention ? <Scale size={22} /> : <FileText size={22} />}
                                </div>
                                <div style={{ flex: 1 }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                    <span className={`sc-legal-type-badge ${badgeClass}`}>
                                      {res.type}
                                    </span>
                                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#059669', background: '#ecfdf5', padding: '2px 8px', borderRadius: '4px' }}>
                                      {res.status}
                                    </span>
                                    <span style={{ fontSize: '11.5px', color: '#94a3b8' }}>
                                      • {res.articlesCount}
                                    </span>
                                  </div>
                                  <h3 className="sc-legal-doc-title">{res.title}</h3>
                                  <p className="sc-legal-doc-desc">{res.desc}</p>
                                </div>
                              </div>
                            </div>

                            {/* Aperçu des Livres / Titres disponibles (Parité avec la structure mobile) */}
                            {res.nodes && res.nodes.length > 0 && (
                              <div className="sc-legal-nodes-preview">
                                {res.nodes.map((node) => (
                                  <span key={node.id} className="sc-legal-node-chip">
                                    <Layers size={11} color="#0245a4" />
                                    <span>{node.title}</span>
                                    <strong>({(node.articles || []).length} art.)</strong>
                                  </span>
                                ))}
                              </div>
                            )}

                            {/* Pied de Carte & Action d'Ouverture du Lecteur Interactif */}
                            <div className="sc-legal-doc-footer">
                              <div className="sc-legal-doc-meta">
                                <span>{res.category}</span>
                                <span>• Journal Officiel RCI</span>
                              </div>
                              <button 
                                className="sc-legal-doc-btn primary"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedDocForReader(res);
                                  setReaderActiveNodeId(res.nodes?.[0]?.id || null);
                                }}
                              >
                                <BookOpen size={14} />
                                <span>Consulter dans le Lecteur</span>
                                <ArrowRight size={13} />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </main>
              </div>
            </div>
          )}

          {/* =========================================================================
              VUE 3 : ANALYSES & DÉCRYPTAGES
             ========================================================================= */}
          {activeTab === 'analyses' && (
            <div className="tab-fade-in" key="tab-analyses">
              <div className="socialeg-seamless-header">
                <div className="socialeg-breadcrumbs-inline">
                  <span className="socialeg-breadcrumb-link" onClick={() => setActiveTab('hub')}>Socialeg</span>
                  <span>/</span>
                  <span className="socialeg-breadcrumb-active">Analyses & Décryptages</span>
                </div>

                <div className="socialeg-page-title-row">
                  <div>
                    <h1 className="socialeg-page-title">Analyses d'experts & Jurisprudence</h1>
                    <p className="socialeg-page-desc">
                      Études approfondies, cas pratiques et avis d'avocats pour sécuriser vos procédures RH et contentieux sociaux.
                    </p>
                  </div>
                </div>
              </div>

              {/* Barre de recherche et filtres */}
              <div className="mobile-features-toolbar">
                <div className="mobile-features-search">
                  <Search size={16} />
                  <input 
                    type="text" 
                    placeholder="Rechercher une analyse ou un sujet d'expert..." 
                    value={mobileSearch}
                    onChange={(e) => setMobileSearch(e.target.value)}
                  />
                </div>

                <div className="mobile-filter-pills">
                  {['TOUT', 'Audit Social', 'Procédure RH', 'Contrats de travail'].map((cat) => (
                    <button
                      key={cat}
                      className={`filter-pill ${mobileAnalysesFilter === cat ? 'active' : ''}`}
                      onClick={() => setMobileAnalysesFilter(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Disposition 2 colonnes avec barre latérale contextuelle droite */}
              <div className="mobile-section-layout">
                {/* Colonne Principale */}
                <div className="mobile-main-column">
                  <div className="mobile-content-grid">
                    {mobileAnalyses
                      .filter(a => mobileAnalysesFilter === 'TOUT' || a.tag === mobileAnalysesFilter)
                      .filter(a => a.title.toLowerCase().includes(mobileSearch.toLowerCase()) || a.summary.toLowerCase().includes(mobileSearch.toLowerCase()))
                      .map((ana) => (
                        <div 
                          key={ana.id} 
                          className="mobile-feature-card"
                          onClick={() => setSelectedArticleForReader({
                            id: ana.id,
                            title: ana.title,
                            category: ana.tag,
                            tagClass: 'jurisprudence',
                            date: ana.date,
                            source: `${ana.author} (${ana.role})`,
                            excerpt: ana.summary
                          })}
                        >
                          <div>
                            <span className="mobile-card-tag jurisprudence">
                              {ana.tag}
                            </span>
                            <h3 className="mobile-card-title">{ana.title}</h3>
                            <p className="mobile-card-desc">{ana.summary}</p>
                          </div>
                          <div className="mobile-card-meta">
                            <div>
                              <div style={{ fontWeight: 700, color: 'var(--ft-text-title)' }}>{ana.author}</div>
                              <div style={{ fontSize: '11px', color: 'var(--ft-text-muted)' }}>{ana.role} • {ana.readTime}</div>
                            </div>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--ft-blue-primary)', fontWeight: 600 }}>
                              Consulter <ArrowRight size={13} />
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Colonne Droite Contextuelle */}
                <aside className="mobile-context-sidebar">
                  <div className="context-widget-card">
                    <div className="context-widget-title">
                      <FileText size={16} color="var(--ft-blue-primary)" />
                      <span>Comité Scientifique</span>
                    </div>
                    <p style={{ fontSize: '12.5px', color: 'var(--ft-text-muted)', lineHeight: '1.45', marginBottom: '12px' }}>
                      Les analyses Socialeg sont corédigées avec des praticiens inscrits au Barreau et des directeurs des ressources humaines.
                    </p>
                    <div className="context-stat-box">
                      <span className="context-stat-label">Articles certifiés</span>
                      <span className="context-stat-val">100% Conformes</span>
                    </div>
                  </div>

                  <div className="context-widget-card">
                    <div className="context-widget-title">
                      <CheckCircle2 size={16} color="var(--ft-accent-green)" />
                      <span>Cas Pratique Certifié</span>
                    </div>
                    <p style={{ fontSize: '12.5px', color: 'var(--ft-text-muted)', lineHeight: '1.45', marginBottom: '12px' }}>
                      Testez immédiatement l'exemple type : Cadre/Comptable 14 ans, 475 000 FCFA.
                    </p>
                    <button 
                      className="socialeg-btn-pill primary sm" 
                      style={{ width: '100%', justifyContent: 'center' }}
                      onClick={chargerCasPratiqueOfficiel}
                    >
                      <Sparkles size={13} />
                      <span>Charger le cas type</span>
                    </button>
                  </div>
                </aside>
              </div>
            </div>
          )}

          {/* =========================================================================
              VUE 4 : FICHES PRATIQUES & MODÈLES DE CONTRATS
             ========================================================================= */}
          {activeTab === 'guides' && (
            <div className="tab-fade-in" key="tab-guides">
              <div className="socialeg-seamless-header">
                <div className="socialeg-breadcrumbs-inline">
                  <span className="socialeg-breadcrumb-link" onClick={() => setActiveTab('hub')}>Socialeg</span>
                  <span>/</span>
                  <span className="socialeg-breadcrumb-active">Fiches Pratiques & Modèles</span>
                </div>

                <div className="socialeg-page-title-row">
                  <div>
                    <h1 className="socialeg-page-title">Fiches d'expert & Modèles de contrats</h1>
                    <p className="socialeg-page-desc">
                      Téléchargez des modèles prêts à l'emploi et certifiés conformes au droit ivoirien pour sécuriser vos embauches et ruptures.
                    </p>
                  </div>
                </div>
              </div>

              {/* Barre de recherche et filtres */}
              <div className="mobile-features-toolbar">
                <div className="mobile-features-search">
                  <Search size={16} />
                  <input 
                    type="text" 
                    placeholder="Rechercher un modèle de contrat ou une fiche..." 
                    value={mobileSearch}
                    onChange={(e) => setMobileSearch(e.target.value)}
                  />
                </div>

                <div className="mobile-filter-pills">
                  {['TOUT', 'MODÈLES & CONTRATS', 'FICHE D\'EXPERT'].map((cat) => (
                    <button
                      key={cat}
                      className={`filter-pill ${mobileToolsFilter === cat ? 'active' : ''}`}
                      onClick={() => setMobileToolsFilter(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Disposition 2 colonnes avec barre latérale contextuelle droite */}
              <div className="mobile-section-layout">
                {/* Colonne Principale */}
                <div className="mobile-main-column">
                  <div className="mobile-content-grid">
                    {mobileTools
                      .filter(t => mobileToolsFilter === 'TOUT' || t.type === mobileToolsFilter)
                      .filter(t => t.title.toLowerCase().includes(mobileSearch.toLowerCase()) || t.desc.toLowerCase().includes(mobileSearch.toLowerCase()))
                      .map((tool) => (
                        <div key={tool.id} className="mobile-feature-card">
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                              <span className="mobile-card-tag social">
                                {tool.type}
                              </span>
                              <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--ft-text-muted)' }}>
                                {tool.format}
                              </span>
                            </div>
                            <h3 className="mobile-card-title">{tool.title}</h3>
                            <p className="mobile-card-desc">{tool.desc}</p>
                          </div>
                          <div className="mobile-card-meta">
                            <span>{tool.downloads} téléchargements</span>
                            <button 
                              className="socialeg-btn-pill primary sm"
                              style={{ padding: '6px 14px' }}
                            >
                              <Download size={13} />
                              <span>Télécharger</span>
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Colonne Droite Contextuelle */}
                <aside className="mobile-context-sidebar">
                  <div className="context-widget-card">
                    <div className="context-widget-title">
                      <FileSpreadsheet size={16} color="var(--ft-blue-primary)" />
                      <span>Modèles Prêts à l'Emploi</span>
                    </div>
                    <div className="context-quick-list">
                      <div className="context-quick-item">
                        <div>
                          <strong>Contrat CDI Cadre</strong>
                          <span>Avec clause d'essai de 3 mois et mobilité.</span>
                        </div>
                      </div>
                      <div className="context-quick-item">
                        <div>
                          <strong>Notification de rupture</strong>
                          <span>Lettre officielle conforme Art. 18.</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="context-widget-card">
                    <div className="context-widget-title">
                      <FolderOpen size={16} color="var(--ft-blue-primary)" />
                      <span>Dossiers Salariés</span>
                    </div>
                    <p style={{ fontSize: '12px', color: 'var(--ft-text-muted)', lineHeight: '1.45', marginBottom: '12px' }}>
                      {dossiersSalaries.length} dossiers déjà archivés et conformes CCIB.
                    </p>
                    <button 
                      className="socialeg-btn-pill sm"
                      style={{ width: '100%', justifyContent: 'center', border: '1px solid var(--ft-border-subtle)', background: '#ffffff' }}
                      onClick={() => setActiveTab('dossiers')}
                    >
                      <span>Voir les dossiers</span>
                    </button>
                  </div>
                </aside>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* 3. PALETTE DE COMMANDES ⌘K */}
      {isCmdOpen && (
        <div className="socialeg-cmd-overlay" onClick={() => setIsCmdOpen(false)}>
          <div className="socialeg-cmd-modal" onClick={(e) => e.stopPropagation()}>
            <div className="socialeg-cmd-header">
              <Search size={18} color="var(--ws-text-muted)" />
              <input 
                type="text" 
                className="socialeg-cmd-input" 
                placeholder="Rechercher un simulateur, une loi ou une action..."
                value={cmdSearch}
                onChange={(e) => setCmdSearch(e.target.value)}
                autoFocus
              />
              <kbd className="socialeg-cmd-kbd">ESC</kbd>
            </div>

            <div className="socialeg-cmd-results">
              <div 
                className="socialeg-cmd-item"
                onClick={() => { setActiveTab('hub'); setIsCmdOpen(false); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Calculator size={16} />
                  <span>Catalogue des simulateurs RH</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--ft-blue-primary)' }}>Simulateurs</span>
              </div>

              <div 
                className="socialeg-cmd-item"
                onClick={() => { setActiveTab('sim-licenciement'); setCurrentStep(1); setIsCmdOpen(false); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Scale size={16} />
                  <span>Simulateur d'indemnités de licenciement</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--ft-blue-primary)' }}>Calculs</span>
              </div>

              <div 
                className="socialeg-cmd-item"
                onClick={() => { setActiveTab('news'); setIsCmdOpen(false); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Newspaper size={16} />
                  <span>Actualités & Réformes sociales</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--ft-text-muted)' }}>Veille</span>
              </div>

              <div 
                className="socialeg-cmd-item"
                onClick={() => { setActiveTab('resources'); setIsCmdOpen(false); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <BookOpen size={16} />
                  <span>Textes officiels & Codes du travail</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--ft-text-muted)' }}>Législation</span>
              </div>

              <div 
                className="socialeg-cmd-item"
                onClick={() => { setActiveTab('analyses'); setIsCmdOpen(false); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <FileText size={16} />
                  <span>Analyses d'experts & Jurisprudence</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--ft-text-muted)' }}>Doctrine</span>
              </div>

              <div 
                className="socialeg-cmd-item"
                onClick={() => { setActiveTab('guides'); setIsCmdOpen(false); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <FileSpreadsheet size={16} />
                  <span>Fiches d'expert & Modèles de contrats</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--ft-text-muted)' }}>Modèles</span>
              </div>

              <div 
                className="socialeg-cmd-item"
                onClick={() => { chargerCasPratiqueOfficiel(); setIsCmdOpen(false); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Sparkles size={16} />
                  <span>Charger l'exemple type : Comptable 14 ans, 475 000 FCFA</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--ft-text-muted)' }}>Cas pratique</span>
              </div>

              <div 
                className="socialeg-cmd-item"
                onClick={() => { setIsCmdOpen(false); setIsShortcutsModalOpen(true); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <HelpCircle size={16} />
                  <span>Afficher tous les raccourcis clavier du logiciel</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--ft-blue-primary)' }}>Aide ( ? )</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. BIS : MODALE DES RACCOURCIS CLAVIER LOGICIEL (NATIVE SHORTCUTS DIALOG) */}
      {isShortcutsModalOpen && (
        <div className="sc-shortcuts-overlay" onClick={() => setIsShortcutsModalOpen(false)}>
          <div className="sc-shortcuts-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sc-shortcuts-header">
              <h3 className="sc-shortcuts-title">
                <Command size={18} color="var(--ft-blue-primary)" />
                <span>Raccourcis Clavier du Logiciel Socialeg</span>
              </h3>
              <button 
                className="reader-btn-icon" 
                onClick={() => setIsShortcutsModalOpen(false)}
                title="Fermer (ESC)"
              >
                <X size={18} />
              </button>
            </div>

            <div className="sc-shortcuts-body">
              {/* Groupe 1 : Navigation Globale */}
              <div>
                <div className="sc-shortcuts-group-title">Navigation Globale & Onglets</div>
                <div className="sc-shortcuts-grid">
                  <div className="sc-shortcut-item">
                    <span className="sc-shortcut-label">Accueil & Cockpit</span>
                    <div className="sc-kbd-combo"><kbd className="sc-kbd">⌘</kbd><kbd className="sc-kbd">1</kbd></div>
                  </div>
                  <div className="sc-shortcut-item">
                    <span className="sc-shortcut-label">Textes Officiels & Codes</span>
                    <div className="sc-kbd-combo"><kbd className="sc-kbd">⌘</kbd><kbd className="sc-kbd">2</kbd></div>
                  </div>
                  <div className="sc-shortcut-item">
                    <span className="sc-shortcut-label">Analyses & Jurisprudence</span>
                    <div className="sc-kbd-combo"><kbd className="sc-kbd">⌘</kbd><kbd className="sc-kbd">3</kbd></div>
                  </div>
                  <div className="sc-shortcut-item">
                    <span className="sc-shortcut-label">Fiches & Guides Pratiques</span>
                    <div className="sc-kbd-combo"><kbd className="sc-kbd">⌘</kbd><kbd className="sc-kbd">4</kbd></div>
                  </div>
                  <div className="sc-shortcut-item">
                    <span className="sc-shortcut-label">Dossiers Salariés & Boîte</span>
                    <div className="sc-kbd-combo"><kbd className="sc-kbd">⌘</kbd><kbd className="sc-kbd">5</kbd></div>
                  </div>
                  <div className="sc-shortcut-item">
                    <span className="sc-shortcut-label">Palette de Commandes Rapides</span>
                    <div className="sc-kbd-combo"><kbd className="sc-kbd">⌘</kbd><kbd className="sc-kbd">K</kbd></div>
                  </div>
                </div>
              </div>

              {/* Groupe 2 : Actions Métier & Moteur RH */}
              <div>
                <div className="sc-shortcuts-group-title">Simulateurs & Actions Métier</div>
                <div className="sc-shortcuts-grid">
                  <div className="sc-shortcut-item">
                    <span className="sc-shortcut-label">Nouveau calcul / Simulation</span>
                    <div className="sc-kbd-combo"><kbd className="sc-kbd">⌘</kbd><kbd className="sc-kbd">N</kbd></div>
                  </div>
                  <div className="sc-shortcut-item">
                    <span className="sc-shortcut-label">Replier / Ouvrir la Sidebar</span>
                    <div className="sc-kbd-combo"><kbd className="sc-kbd">⌘</kbd><kbd className="sc-kbd">B</kbd></div>
                  </div>
                  <div className="sc-shortcut-item">
                    <span className="sc-shortcut-label">Étape suivante du calcul</span>
                    <div className="sc-kbd-combo"><kbd className="sc-kbd">Alt</kbd><kbd className="sc-kbd">→</kbd></div>
                  </div>
                  <div className="sc-shortcut-item">
                    <span className="sc-shortcut-label">Étape précédente du calcul</span>
                    <div className="sc-kbd-combo"><kbd className="sc-kbd">Alt</kbd><kbd className="sc-kbd">←</kbd></div>
                  </div>
                </div>
              </div>

              {/* Groupe 3 : Contrôles d'Interface */}
              <div>
                <div className="sc-shortcuts-group-title">Fenêtres, Lecteur & Aide</div>
                <div className="sc-shortcuts-grid">
                  <div className="sc-shortcut-item">
                    <span className="sc-shortcut-label">Fermer toute modale / lecteur</span>
                    <div className="sc-kbd-combo"><kbd className="sc-kbd">ESC</kbd></div>
                  </div>
                  <div className="sc-shortcut-item">
                    <span className="sc-shortcut-label">Afficher ce panneau d'aide</span>
                    <div className="sc-kbd-combo"><kbd className="sc-kbd">?</kbd> <span style={{ fontSize: '11px', color: '#94a3b8' }}>ou</span> <kbd className="sc-kbd">⌘</kbd><kbd className="sc-kbd">/</kbd></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. LECTEUR INTERACTIF DE TEXTE JURIDIQUE (PARITÉ MOBILE AVEC ARBORESCENCE & THEMES) */}
      {selectedDocForReader && (
        <div className="socialeg-reader-overlay" onClick={() => setSelectedDocForReader(null)}>
          <div 
            className={`socialeg-reader-modal theme-${readerTheme}`} 
            onClick={(e) => e.stopPropagation()}
          >
            {/* Barre d'outils supérieure */}
            <div className="reader-top-bar">
              <div className="reader-doc-info">
                <BookOpen size={20} color={readerTheme === 'dark' ? '#60a5fa' : 'var(--ft-blue-primary)'} />
                <div>
                  <div className="reader-doc-title">{selectedDocForReader.title}</div>
                  <div style={{ fontSize: '12px', opacity: 0.7 }}>
                    {selectedDocForReader.type} • {selectedDocForReader.status}
                  </div>
                </div>
              </div>

              {/* Contrôles de lecture : Taille de police, Thème, Fermer */}
              <div className="reader-actions">
                {/* Sélecteur de contraste */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(0,0,0,0.04)', padding: '3px', borderRadius: '8px' }}>
                  <button 
                    className="reader-btn-icon" 
                    title="Thème Clair"
                    onClick={() => setReaderTheme('light')}
                    style={{ background: readerTheme === 'light' ? '#ffffff' : 'transparent' }}
                  >
                    <Sun size={15} />
                  </button>
                  <button 
                    className="reader-btn-icon" 
                    title="Thème Sépia"
                    onClick={() => setReaderTheme('sepia')}
                    style={{ background: readerTheme === 'sepia' ? '#fbf0d9' : 'transparent', color: '#5f4b32' }}
                  >
                    <span style={{ fontSize: '12px', fontWeight: 800 }}>A</span>
                  </button>
                  <button 
                    className="reader-btn-icon" 
                    title="Thème Sombre"
                    onClick={() => setReaderTheme('dark')}
                    style={{ background: readerTheme === 'dark' ? '#1e293b' : 'transparent', color: readerTheme === 'dark' ? '#ffffff' : 'inherit' }}
                  >
                    <Moon size={15} />
                  </button>
                </div>

                {/* Contrôle taille de texte */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <button 
                    className="reader-btn-icon" 
                    title="Réduire le texte"
                    onClick={() => setReaderFontSize(Math.max(13, readerFontSize - 1))}
                  >
                    <ZoomOut size={15} />
                  </button>
                  <span style={{ fontSize: '12px', fontWeight: 700, minWidth: '32px', textAlign: 'center' }}>
                    {readerFontSize}pt
                  </span>
                  <button 
                    className="reader-btn-icon" 
                    title="Agrandir le texte"
                    onClick={() => setReaderFontSize(Math.min(22, readerFontSize + 1))}
                  >
                    <ZoomIn size={15} />
                  </button>
                </div>

                <button 
                  className="reader-btn-icon" 
                  title="Fermer le lecteur"
                  onClick={() => setSelectedDocForReader(null)}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Corps du lecteur : Table des matières + Flux des articles */}
            <div className="reader-body-split">
              {/* Table des matières latérale */}
              <aside className="reader-toc-sidebar">
                <div className="reader-toc-title">
                  <ListTree size={14} />
                  <span>Sommaire Interactif</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {(selectedDocForReader.nodes || []).map((node) => (
                    <div key={node.id}>
                      <div 
                        className={`reader-toc-item ${readerActiveNodeId === node.id ? 'active' : ''}`}
                        onClick={() => {
                          setReaderActiveNodeId(node.id);
                          const el = document.getElementById(`doc-node-${node.id}`);
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        <span>{node.title}</span>
                        <span style={{ fontSize: '11px', opacity: 0.6 }}>{(node.articles || []).length} art.</span>
                      </div>

                      {/* Sous-articles */}
                      {(node.articles || []).map((art) => (
                        <div 
                          key={art.id}
                          className="reader-toc-subitem"
                          onClick={() => {
                            const el = document.getElementById(`doc-art-${art.id}`);
                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                          }}
                        >
                          <strong>{art.number}</strong> : {art.title}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </aside>

              {/* Panneau de lecture du texte juridique */}
              <main className="reader-main-pane">
                <div className="reader-page-container">
                  {(selectedDocForReader.nodes || []).map((node) => (
                    <section key={node.id} id={`doc-node-${node.id}`} style={{ marginBottom: '40px' }}>
                      <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '20px', borderBottom: '2px solid rgba(0,0,0,0.08)', paddingBottom: '8px' }}>
                        {node.title}
                      </h2>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                        {(node.articles || []).map((art) => (
                          <article key={art.id} id={`doc-art-${art.id}`} className="reader-article-card">
                            <div className="reader-article-header">
                              <span className="reader-article-num">{art.number}</span>
                              <span style={{ fontSize: '13.5px', fontWeight: 700 }}>{art.title}</span>
                            </div>
                            <div 
                              className="reader-article-content"
                              style={{ fontSize: `${readerFontSize}px` }}
                            >
                              {art.content}
                            </div>
                          </article>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </main>
            </div>
          </div>
        </div>
      )}

      {/* 5. LECTEUR D'ACTUALITÉS & D'ANALYSES IMMERSIF (PARITÉ MOBILE) */}
      {selectedArticleForReader && (
        <div className="socialeg-reader-overlay" onClick={() => setSelectedArticleForReader(null)}>
          <div 
            className={`socialeg-reader-modal theme-${readerTheme}`} 
            style={{ maxWidth: '840px', height: '88vh' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* En-tête */}
            <div className="reader-top-bar">
              <span className={`mobile-card-tag ${selectedArticleForReader.tagClass || 'legislation'}`} style={{ margin: 0 }}>
                {selectedArticleForReader.category}
              </span>

              <div className="reader-actions">
                {/* Thèmes */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(0,0,0,0.04)', padding: '3px', borderRadius: '8px' }}>
                  <button 
                    className="reader-btn-icon" 
                    title="Clair"
                    onClick={() => setReaderTheme('light')}
                    style={{ background: readerTheme === 'light' ? '#ffffff' : 'transparent' }}
                  >
                    <Sun size={15} />
                  </button>
                  <button 
                    className="reader-btn-icon" 
                    title="Sépia"
                    onClick={() => setReaderTheme('sepia')}
                    style={{ background: readerTheme === 'sepia' ? '#fbf0d9' : 'transparent', color: '#5f4b32' }}
                  >
                    <span style={{ fontSize: '12px', fontWeight: 800 }}>A</span>
                  </button>
                  <button 
                    className="reader-btn-icon" 
                    title="Sombre"
                    onClick={() => setReaderTheme('dark')}
                    style={{ background: readerTheme === 'dark' ? '#1e293b' : 'transparent', color: readerTheme === 'dark' ? '#ffffff' : 'inherit' }}
                  >
                    <Moon size={15} />
                  </button>
                </div>

                {/* Taille de police */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <button 
                    className="reader-btn-icon" 
                    onClick={() => setReaderFontSize(Math.max(13, readerFontSize - 1))}
                  >
                    <ZoomOut size={15} />
                  </button>
                  <span style={{ fontSize: '12px', fontWeight: 700, minWidth: '32px', textAlign: 'center' }}>
                    {readerFontSize}pt
                  </span>
                  <button 
                    className="reader-btn-icon" 
                    onClick={() => setReaderFontSize(Math.min(24, readerFontSize + 1))}
                  >
                    <ZoomIn size={15} />
                  </button>
                </div>

                <button 
                  className="reader-btn-icon" 
                  onClick={() => setSelectedArticleForReader(null)}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Corps immersif */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '36px 48px' }}>
              <div className="immersive-article-view">
                <h1 style={{ fontSize: '26px', fontWeight: 800, lineHeight: 1.3, marginBottom: '14px' }}>
                  {selectedArticleForReader.title}
                </h1>

                <div className="immersive-article-meta">
                  <span>{selectedArticleForReader.date}</span>
                  <span>•</span>
                  <span>{selectedArticleForReader.source}</span>
                </div>

                <div 
                  className="immersive-article-body"
                  style={{ fontSize: `${readerFontSize}px` }}
                >
                  <p style={{ fontWeight: 600, fontSize: `${readerFontSize + 1}px`, color: 'var(--ft-blue-primary)' }}>
                    {selectedArticleForReader.excerpt}
                  </p>
                  <p>
                    Cette disposition s'inscrit dans le cadre de la consolidation du droit social ivoirien. Les services des ressources humaines et les conseils juridiques doivent veiller à l'alignement immédiat des clauses contractuelles et des grilles de rémunération interne.
                  </p>
                  <p>
                    En cas de litige individuel ou collectif porté devant l'Inspection du Travail ou la juridiction sociale compétente, le respect des formalités procédurales et des délais légaux de notification constitue un élément déterminant de l'appréciation du juge.
                  </p>
                  <div style={{ marginTop: '28px', padding: '16px 20px', borderRadius: '12px', background: 'rgba(2, 69, 164, 0.06)', borderLeft: '4px solid var(--ft-blue-primary)' }}>
                    <strong>Note Pratique Socialeg :</strong> Vous pouvez vérifier les incidences financières de cette réglementation en accédant directement au simulateur d'indemnités de licenciement et de préavis.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
