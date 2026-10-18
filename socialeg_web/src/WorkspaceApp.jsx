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
  Newspaper,
  FileSpreadsheet,
  Bookmark,
  ExternalLink,
  Filter,
  Eye
} from 'lucide-react';
import './styles/socialeg-desktop.css';

export default function WorkspaceApp() {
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

  const [mobileResources] = useState([
    {
      id: 1,
      title: "Code du Travail Ivoirien (Loi n° 2015-532)",
      type: "Loi Fondamentale",
      articlesCount: "428 articles",
      status: "En vigueur",
      category: "Travail & Emploi",
      desc: "Texte de référence régissant les relations individuelles et collectives de travail, les contrats (CDD, CDI), le préavis, les congés et les procédures de rupture en Côte d'Ivoire."
    },
    {
      id: 2,
      title: "Convention Collective Interprofessionnelle (CCIB)",
      type: "Convention Cadre",
      articlesCount: "86 articles",
      status: "En vigueur",
      category: "Conventions",
      desc: "Accords paritaires entre organisations d'employeurs et syndicats de travailleurs. Fixe les coefficients hiérarchiques, les congés d'ancienneté et les indemnités de rupture."
    },
    {
      id: 3,
      title: "Code de Prévoyance Sociale (Loi n° 99-477)",
      type: "Code Spécialisé",
      articlesCount: "194 articles",
      status: "En vigueur",
      category: "Sécurité Sociale",
      desc: "Régime général de prévoyance sociale : prestations familiales, assurance vieillesse (retraite CNPS), invalidité, décès, accidents du travail et maladies professionnelles."
    },
    {
      id: 4,
      title: "Décret n° 96-200 relatif aux indemnités de licenciement",
      type: "Décret d'application",
      articlesCount: "12 articles",
      status: "En vigueur",
      category: "Indemnités",
      desc: "Modalités d'application des pourcentages par tranches d'ancienneté : 30% (années 1-5), 35% (années 6-10) et 40% (au-delà de 10 ans)."
    },
    {
      id: 5,
      title: "Décret n° 96-201 relatif aux durées et dispenses de préavis",
      type: "Décret d'application",
      articlesCount: "9 articles",
      status: "En vigueur",
      category: "Préavis",
      desc: "Délais légaux de préavis selon la qualification (ouvriers, employés, agents de maîtrise, cadres) et conditions de l'indemnité compensatrice."
    }
  ]);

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

  // Raccourci clavier ⌘K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCmdOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsCmdOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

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
      {/* 1. SIDEBAR ÉPURÉE */}
      <aside 
        className="socialeg-desktop-sidebar"
        style={{ width: `${sidebarWidth}px` }}
      >
        <div 
          ref={resizerRef}
          className={`sidebar-resizer-handle ${isResizing ? 'is-resizing' : ''}`}
          onMouseDown={startResizing}
          title="Faire glisser pour redimensionner"
        />

        <div className="socialeg-sidebar-scroll">
          {/* Brand header */}
          <div className="socialeg-app-brand">
            <Link to="/" className="socialeg-brand-title">
              <div className="socialeg-brand-logo-icon">
                <Scale size={16} />
              </div>
              <span>Socialeg</span>
            </Link>
            <span className="socialeg-brand-badge">Entreprise</span>
          </div>

          {/* Trigger ⌘K */}
          <button 
            className="socialeg-cmd-trigger"
            onClick={() => setIsCmdOpen(true)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Search size={14} />
              <span>Rechercher un simulateur...</span>
            </div>
            <kbd className="socialeg-cmd-kbd">⌘K</kbd>
          </button>

          {/* Navigation Latérale */}
          
          {/* SECTION 1 : APPLICATION SOCIALEG */}
          <div className="socialeg-sidebar-group">
            <div className="socialeg-group-title">Application Socialeg</div>
            
            <div 
              className={`socialeg-sidebar-item ${activeTab === 'news' ? 'active' : ''}`}
              onClick={() => setActiveTab('news')}
            >
              <div className="socialeg-sidebar-item-left">
                <Newspaper size={16} />
                <span>Actualités & Réformes</span>
              </div>
              <span className="socialeg-item-badge">{mobileNews.length}</span>
            </div>

            <div 
              className={`socialeg-sidebar-item ${activeTab === 'resources' ? 'active' : ''}`}
              onClick={() => setActiveTab('resources')}
            >
              <div className="socialeg-sidebar-item-left">
                <BookOpen size={16} />
                <span>Textes & Codes Ivoiriens</span>
              </div>
              <span className="socialeg-item-badge">{mobileResources.length}</span>
            </div>

            <div 
              className={`socialeg-sidebar-item ${activeTab === 'analyses' ? 'active' : ''}`}
              onClick={() => setActiveTab('analyses')}
            >
              <div className="socialeg-sidebar-item-left">
                <FileText size={16} />
                <span>Analyses & Décryptages</span>
              </div>
              <span className="socialeg-item-badge">{mobileAnalyses.length}</span>
            </div>

            <div 
              className={`socialeg-sidebar-item ${activeTab === 'guides' ? 'active' : ''}`}
              onClick={() => setActiveTab('guides')}
            >
              <div className="socialeg-sidebar-item-left">
                <FileSpreadsheet size={16} />
                <span>Fiches & Modèles Types</span>
              </div>
              <span className="socialeg-item-badge">{mobileTools.length}</span>
            </div>
          </div>

          {/* SECTION 2 : OUTILS PRO & SIMULATEURS */}
          <div className="socialeg-sidebar-group" style={{ marginTop: '16px' }}>
            <div className="socialeg-group-title">Outils & Simulateurs Pro</div>
            
            <div 
              className={`socialeg-sidebar-item ${activeTab === 'hub' ? 'active' : ''}`}
              onClick={() => { setActiveTab('hub'); setCurrentStep(1); }}
            >
              <div className="socialeg-sidebar-item-left">
                <Calculator size={16} />
                <span>Catalogue des Simulateurs</span>
              </div>
            </div>

            <div 
              className={`socialeg-sidebar-item ${activeTab === 'sim-licenciement' ? 'active' : ''}`}
              onClick={() => { setActiveTab('sim-licenciement'); setCurrentStep(1); }}
            >
              <div className="socialeg-sidebar-item-left">
                <Scale size={16} />
                <span>Simulateur Licenciement & STC</span>
              </div>
            </div>

            <div 
              className={`socialeg-sidebar-item ${activeTab === 'dossiers' ? 'active' : ''}`}
              onClick={() => setActiveTab('dossiers')}
            >
              <div className="socialeg-sidebar-item-left">
                <FolderOpen size={16} />
                <span>Dossiers Salariés & Calculs</span>
              </div>
              <span className="socialeg-item-badge">{dossiersSalaries.length}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="socialeg-sidebar-footer">
          <div className="socialeg-profile-card">
            <div className="socialeg-profile-info">
              <div className="socialeg-avatar">DRH</div>
              <div>
                <div className="socialeg-user-name">Cabinet & Société CI</div>
                <div className="socialeg-user-role">Licence Entreprise Active</div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '12px', padding: '0 6px' }}>
            <Link 
              to="/" 
              style={{ fontSize: '12.5px', color: '#555b63', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 600 }}
            >
              <span>Voir la page d'accueil</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </aside>

      {/* 2. ESPACE DE TRAVAIL PRINCIPAL */}
      <main className="socialeg-main-viewport">
        <div className="socialeg-content-centered">
          
          {/* =========================================================================
              VUE 1 : PAGE D'ACCUEIL DES SIMULATEURS (HUB & CATALOGUE)
             ========================================================================= */}
          {activeTab === 'hub' && (
            <div className="tab-fade-in" key="tab-hub">
              <div className="socialeg-seamless-header">
                <div className="socialeg-breadcrumbs-inline">
                  <span className="socialeg-breadcrumb-link" onClick={() => setActiveTab('hub')}>Socialeg</span>
                  <span>/</span>
                  <span className="socialeg-breadcrumb-active">Simulateurs</span>
                </div>

                <div className="socialeg-page-title-row">
                  <div>
                    <h1 className="socialeg-page-title">Simulez vos indemnités et vos droits</h1>
                    <p className="socialeg-page-desc">
                      Des estimations claires pour prendre les bonnes décisions en matière de droit social. Calculs fondés sur le Code du travail ivoirien et la Convention Collective Interprofessionnelle (CCIB).
                    </p>
                  </div>

                  <button 
                    className="socialeg-btn-pill"
                    onClick={chargerCasPratiqueOfficiel}
                    title="Exemple type certifié : Cadre/Comptable 14 ans, 475 000 FCFA"
                  >
                    <BookOpen size={14} />
                    <span>Charger le cas pratique type</span>
                  </button>
                </div>
              </div>

              {/* Grille des simulateurs métier */}
              <div className="sim-catalog-grid">
                
                {/* CARTE 1 : INDEMNITÉ DE LICENCIEMENT */}
                <div 
                  className="sim-catalog-card"
                  onClick={() => { setActiveTab('sim-licenciement'); setCurrentStep(1); }}
                >
                  <div>
                    <div className="sim-catalog-card-icon">
                      <Scale size={24} />
                    </div>
                    <h3 className="sim-catalog-card-title">1°) Indemnité de licenciement</h3>
                    <p className="sim-catalog-card-desc">
                      Calcul par tranches officielles : 30% (1re à 5e année), 35% (6e à 10e année) et 40% (au-delà de la 10e année).
                    </p>
                  </div>
                  <div className="sim-catalog-card-footer">
                    <span className="sim-catalog-card-badge ready">Loi 2015-532 • Décret 96-200</span>
                    <button 
                      className="socialeg-btn-pill primary sm"
                      onClick={(e) => { e.stopPropagation(); setActiveTab('sim-licenciement'); setCurrentStep(1); }}
                    >
                      Calculer l'indemnité
                    </button>
                  </div>
                </div>

                {/* CARTE 2 : INDEMNITÉ COMPENSATRICE DE PRÉAVIS */}
                <div 
                  className="sim-catalog-card"
                  onClick={() => { setActiveTab('sim-licenciement'); setCurrentStep(3); }}
                >
                  <div>
                    <div className="sim-catalog-card-icon">
                      <Clock size={24} />
                    </div>
                    <h3 className="sim-catalog-card-title">2°) Indemnité compensatrice de préavis</h3>
                    <p className="sim-catalog-card-desc">
                      Évaluation selon le contrat ou la convention : Salaire Moyen Mensuel (SMM) multiplié par la durée du préavis non exécuté.
                    </p>
                  </div>
                  <div className="sim-catalog-card-footer">
                    <span className="sim-catalog-card-badge ready">CCIB • Décret 96-201</span>
                    <button 
                      className="socialeg-btn-pill primary sm"
                      onClick={(e) => { e.stopPropagation(); setActiveTab('sim-licenciement'); setCurrentStep(3); }}
                    >
                      Calculer le préavis
                    </button>
                  </div>
                </div>

                {/* CARTE 3 : INDEMNITÉ COMPENSATRICE DE CONGÉS PAYÉS & DERNIER SALAIRE */}
                <div 
                  className="sim-catalog-card"
                  onClick={() => { setActiveTab('sim-licenciement'); setCurrentStep(4); }}
                >
                  <div>
                    <div className="sim-catalog-card-icon">
                      <Coins size={24} />
                    </div>
                    <h3 className="sim-catalog-card-title">3°) Indemnité compensatrice de congés payés</h3>
                    <p className="sim-catalog-card-desc">
                      Règle officielle des 2,2 jours/mois de travail effectif et salaire journalier moyen (SMM ÷ 30 jours), incluant le salaire de présence.
                    </p>
                  </div>
                  <div className="sim-catalog-card-footer">
                    <span className="sim-catalog-card-badge ready">Règle 2,2j/m • 30j calendaires</span>
                    <button 
                      className="socialeg-btn-pill primary sm"
                      onClick={(e) => { e.stopPropagation(); setActiveTab('sim-licenciement'); setCurrentStep(4); }}
                    >
                      Calculer les congés
                    </button>
                  </div>
                </div>

                {/* CARTE 4 : PRÉJUDICE ABUSIF, DÉMISSION & RUPTURE CONVENTIONNELLE */}
                <div 
                  className="sim-catalog-card"
                  onClick={() => { setActiveTab('sim-licenciement'); setCurrentStep(1); }}
                >
                  <div>
                    <div className="sim-catalog-card-icon">
                      <ShieldCheck size={24} />
                    </div>
                    <h3 className="sim-catalog-card-title">4°) Licenciement abusif, Démission & Rupture</h3>
                    <p className="sim-catalog-card-desc">
                      Dommages et intérêts pour préjudice (limite 20 mois), règles restrictives de la démission et plancher de la rupture conventionnelle.
                    </p>
                  </div>
                  <div className="sim-catalog-card-footer">
                    <span className="sim-catalog-card-badge ready">Limite 20 mois • Art. 18</span>
                    <button 
                      className="socialeg-btn-pill primary sm"
                      onClick={(e) => { e.stopPropagation(); setActiveTab('sim-licenciement'); setCurrentStep(1); }}
                    >
                      Simuler les régimes
                    </button>
                  </div>
                </div>

              </div>

              {/* Bloc de confiance professionnel */}
              <div style={{ marginTop: '36px', padding: '20px 24px', background: '#ffffff', border: '1px solid var(--ws-stone-border)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--ws-accent-green-bg)', color: 'var(--ws-accent-green)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <CheckCircle2 size={22} />
                  </div>
                  <div>
                    <div style={{ fontSize: '14.5px', fontWeight: 800, color: 'var(--ws-text-black)' }}>Calculs conformes aux textes officiels ivoiriens</div>
                    <div style={{ fontSize: '12.5px', color: 'var(--ws-text-muted)' }}>Décrets n° 96-200 et n° 96-201 • Loi n° 2015-532 • Barème officiel de la CCIB</div>
                  </div>
                </div>
                <button 
                  className="socialeg-btn-pill sm"
                  onClick={() => setActiveTab('dossiers')}
                >
                  Consulter mes dossiers récents
                </button>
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
                        <div key={actu.id} className="mobile-feature-card">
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
                              Lire <ArrowRight size={13} />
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
              <div className="socialeg-seamless-header">
                <div className="socialeg-breadcrumbs-inline">
                  <span className="socialeg-breadcrumb-link" onClick={() => setActiveTab('hub')}>Socialeg</span>
                  <span>/</span>
                  <span className="socialeg-breadcrumb-active">Textes de Lois & Codes</span>
                </div>

                <div className="socialeg-page-title-row">
                  <div>
                    <h1 className="socialeg-page-title">Bibliothèque Juridique Intégrale</h1>
                    <p className="socialeg-page-desc">
                      Accédez aux textes officiels de la République de Côte d'Ivoire : Code du travail, Code de prévoyance sociale, conventions et décrets d'application.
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
                    placeholder="Rechercher une loi, un décret ou un article..." 
                    value={mobileSearch}
                    onChange={(e) => setMobileSearch(e.target.value)}
                  />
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

              {/* Disposition 2 colonnes avec barre latérale contextuelle droite */}
              <div className="mobile-section-layout">
                {/* Colonne Principale */}
                <div className="mobile-main-column">
                  <div className="mobile-content-grid">
                    {mobileResources
                      .filter(r => mobileResourcesFilter === 'TOUT' || r.category === mobileResourcesFilter)
                      .filter(r => r.title.toLowerCase().includes(mobileSearch.toLowerCase()) || r.desc.toLowerCase().includes(mobileSearch.toLowerCase()))
                      .map((res) => (
                        <div key={res.id} className="mobile-feature-card">
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                              <span className="mobile-card-tag legislation">
                                {res.type}
                              </span>
                              <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--ft-accent-green)', background: 'var(--ft-accent-green-bg)', padding: '2px 8px', borderRadius: '4px' }}>
                                {res.status}
                              </span>
                            </div>
                            <h3 className="mobile-card-title">{res.title}</h3>
                            <p className="mobile-card-desc">{res.desc}</p>
                          </div>
                          <div className="mobile-card-meta">
                            <span>{res.articlesCount} • {res.category}</span>
                            <button 
                              className="socialeg-btn-pill sm"
                              style={{ border: '1px solid var(--ft-border-subtle)', background: '#ffffff', padding: '4px 10px' }}
                            >
                              <BookOpen size={13} />
                              <span>Consulter</span>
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
                      <BookOpen size={16} color="var(--ft-blue-primary)" />
                      <span>Textes de Référence</span>
                    </div>
                    <div className="context-stat-box">
                      <span className="context-stat-label">Code du Travail</span>
                      <span className="context-stat-val">Loi 2015-532</span>
                    </div>
                    <div className="context-stat-box">
                      <span className="context-stat-label">Convention Cadre</span>
                      <span className="context-stat-val">CCIB 1977</span>
                    </div>
                    <div className="context-stat-box">
                      <span className="context-stat-label">Prévoyance Sociale</span>
                      <span className="context-stat-val">Loi 99-477</span>
                    </div>
                  </div>

                  <div className="context-widget-card">
                    <div className="context-widget-title">
                      <Scale size={16} color="var(--ft-blue-primary)" />
                      <span>Barème de Licenciement</span>
                    </div>
                    <p style={{ fontSize: '12px', color: 'var(--ft-text-muted)', lineHeight: '1.45', marginBottom: '10px' }}>
                      Règles des décrets 96-200 :
                    </p>
                    <div style={{ fontSize: '12px', color: 'var(--ft-text-body)', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                      <div>• <strong>1re à 5e année</strong> : 30% du SMM</div>
                      <div>• <strong>6e à 10e année</strong> : 35% du SMM</div>
                      <div>• <strong>Au-delà de 10 ans</strong> : 40% du SMM</div>
                    </div>
                  </div>
                </aside>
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
                        <div key={ana.id} className="mobile-feature-card">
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
                              Lire <ArrowRight size={13} />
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
                onClick={() => { setActiveTab('dossiers'); setIsCmdOpen(false); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <FolderOpen size={16} />
                  <span>Consulter les dossiers salariés enregistrés</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--ft-text-muted)' }}>Historique</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
