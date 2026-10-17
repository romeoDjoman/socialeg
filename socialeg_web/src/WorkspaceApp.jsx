import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calculator, 
  Scale, 
  FileText, 
  Briefcase, 
  Search, 
  Download, 
  Plus, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  ChevronRight, 
  Building, 
  User, 
  ShieldCheck, 
  Layers, 
  AlertTriangle,
  FolderOpen,
  ArrowUpRight,
  Command,
  Home,
  Newspaper,
  BookOpen,
  Library,
  FileCode,
  FilePlus,
  FolderPlus,
  Compass
} from 'lucide-react';
import './styles/socialeg-desktop.css';

export default function WorkspaceApp() {
  // Navigation active :
  // Section A: 'home' (Vue d'ensemble) | 'actualites' (Veille juridique) | 'textes' (Codes officiels)
  // Section B: 'stc' (Calculateur STC) | 'cdd' (Audit CDD) | 'cnps' (Barèmes CNPS) | 'dossiers' (Fiches Salariés) | 'contrats' (Générateur) | 'conventions' (CCIB & Secteurs)
  // Section C: 'notion-notes' (Notes de synthèse RH) | 'notion-procedures' (Procédures de rupture) | 'notion-modeles' (Modèles types)
  const [activeTab, setActiveTab] = useState('stc');
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [cmdSearch, setCmdSearch] = useState('');

  // Sidebar resizable state (min 220px, max 420px, default 260px)
  const [sidebarWidth, setSidebarWidth] = useState(260);
  const [isResizing, setIsResizing] = useState(false);
  const resizerRef = useRef(null);

  // Données du formulaire Simulateur Solde de Tout Compte (CCIB Côte d'Ivoire)
  const [salaireBase, setSalaireBase] = useState(450000);
  const [ancienneteAnnees, setAncienneteAnnees] = useState(4);
  const [statut, setStatut] = useState('cadre'); // 'cadre' | 'employe' | 'ouvrier'
  const [motifDepart, setMotifDepart] = useState('licenciement'); // 'licenciement' | 'demission' | 'retraite'
  const [preavisEffectue, setPreavisEffectue] = useState('non'); // 'oui' | 'non'

  // Calcul dynamique selon le barème officiel CCIB ivoirien
  // Indemnité de licenciement légale :
  // - 1 à 5 ans : 30% du salaire moyen par année de présence
  // - 6 à 10 ans : 35%
  // - Au-delà de 10 ans : 40%
  const calculerIndemniteLicenciement = () => {
    if (motifDepart === 'demission') return 0;
    let montant = 0;
    if (ancienneteAnnees <= 5) {
      montant = ancienneteAnnees * (salaireBase * 0.30);
    } else if (ancienneteAnnees <= 10) {
      montant = (5 * (salaireBase * 0.30)) + ((ancienneteAnnees - 5) * (salaireBase * 0.35));
    } else {
      montant = (5 * (salaireBase * 0.30)) + (5 * (salaireBase * 0.35)) + ((ancienneteAnnees - 10) * (salaireBase * 0.40));
    }
    return Math.round(montant);
  };

  // Préavis légal CCIB : Cadres = 3 mois, Employés/Ouvriers = 1 à 2 mois
  const calculerPreavis = () => {
    if (preavisEffectue === 'oui') return 0;
    const moisPreavis = statut === 'cadre' ? 3 : (ancienneteAnnees > 5 ? 2 : 1);
    return Math.round(salaireBase * moisPreavis);
  };

  // Congés payés compensateurs (estimation 1 mois de référence)
  const congesPayes = Math.round(salaireBase * 0.0833 * 12); // ~1 mois
  const indemniteLicenciement = calculerIndemniteLicenciement();
  const indemnitePreavis = calculerPreavis();
  const totalSTC = indemniteLicenciement + indemnitePreavis + congesPayes;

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

  // Gestion du redimensionnement de la sidebar au drag & drop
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

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  // Fiches salariés récentes (Gestion d'entreprise)
  const [dossiersSalaries, setDossiersSalaries] = useState([
    { id: 'DOS-2026-081', nom: 'Kouassi Yao', poste: 'Directeur des Opérations', statut: 'Cadre', motif: 'Rupture conventionnelle', total: '4 820 000 FCFA', date: 'Hier', statutBadge: 'Conforme CCIB' },
    { id: 'DOS-2026-079', nom: 'Mireille Bamba', poste: 'Comptable Senior', statut: 'Agent de maîtrise', motif: 'Licenciement économique', total: '2 150 000 FCFA', date: 'Il y a 3 jours', statutBadge: 'Audité' },
    { id: 'DOS-2026-074', nom: 'Amadou Koné', poste: 'Technicien BTP', statut: 'Ouvrier', motif: 'Départ à la retraite', total: '3 375 000 FCFA', date: '12 Octobre', statutBadge: 'Attestation prête' }
  ]);

  // Pages Notion RH de l'utilisateur
  const [notionPages, setNotionPages] = useState([
    { id: 'notion-notes', title: 'Note stratégique : Réforme SMIG 2026', icon: '📝', date: 'Modifié hier' },
    { id: 'notion-procedures', title: 'Checklist : Procédure rupture amiable', icon: '⚖️', date: 'Modifié le 14 oct.' },
    { id: 'notion-modeles', title: 'Courriers types & Convocation préalable', icon: '📁', date: 'Modifié le 09 oct.' }
  ]);

  const ajouterPageNotion = () => {
    const nouveauTitre = prompt("Titre de la nouvelle page de travail :");
    if (nouveauTitre && nouveauTitre.trim() !== "") {
      const newPage = {
        id: `notion-${Date.now()}`,
        title: nouveauTitre.trim(),
        icon: '📄',
        date: "À l'instant"
      };
      setNotionPages([...notionPages, newPage]);
      setActiveTab(newPage.id);
    }
  };

  return (
    <div className="socialeg-desktop-app">
      {/* 1. SIDEBAR EXTENSIBLE AVEC 3 SECTIONS STRICTES */}
      <aside 
        className="socialeg-desktop-sidebar"
        style={{ width: `${sidebarWidth}px` }}
      >
        {/* Poignée de redimensionnement discrète */}
        <div 
          ref={resizerRef}
          className={`sidebar-resizer-handle ${isResizing ? 'is-resizing' : ''}`}
          onMouseDown={startResizing}
          title="Faire glisser pour redimensionner la barre latérale"
        />

        <div className="socialeg-sidebar-scroll">
          {/* Brand header - Exactement "Socialeg" comme la section 1 de la Landing */}
          <div className="socialeg-app-brand">
            <Link to="/" className="socialeg-brand-title">
              <div className="socialeg-brand-logo-icon">
                <Scale size={16} />
              </div>
              <span>Socialeg</span>
            </Link>
            <span className="socialeg-brand-badge">Entreprise</span>
          </div>

          {/* Trigger de la Palette de commandes (⌘K) */}
          <button 
            className="socialeg-cmd-trigger"
            onClick={() => setIsCmdOpen(true)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Search size={14} />
              <span>Actions & Lois...</span>
            </div>
            <kbd className="socialeg-cmd-kbd">⌘K</kbd>
          </button>

          {/* SECTION A : NAVIGATION PRINCIPALE DE L'APPLICATION */}
          <div className="socialeg-sidebar-group">
            <div className="socialeg-group-title">Navigation Principale</div>
            
            <div 
              className={`socialeg-sidebar-item ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => setActiveTab('home')}
            >
              <div className="socialeg-sidebar-item-left">
                <Home size={16} />
                <span>Vue d'ensemble</span>
              </div>
            </div>

            <div 
              className={`socialeg-sidebar-item ${activeTab === 'actualites' ? 'active' : ''}`}
              onClick={() => setActiveTab('actualites')}
            >
              <div className="socialeg-sidebar-item-left">
                <Newspaper size={16} />
                <span>Actualités & Veille</span>
              </div>
              <span className="socialeg-item-badge">Hebdo</span>
            </div>

            <div 
              className={`socialeg-sidebar-item ${activeTab === 'textes' ? 'active' : ''}`}
              onClick={() => setActiveTab('textes')}
            >
              <div className="socialeg-sidebar-item-left">
                <BookOpen size={16} />
                <span>Textes & Codes CI</span>
              </div>
            </div>
          </div>

          {/* SECTION B : OUTILS ENTREPRISES & RH */}
          <div className="socialeg-sidebar-group">
            <div className="socialeg-group-title">Outils Entreprises & RH</div>
            
            <div 
              className={`socialeg-sidebar-item ${activeTab === 'stc' ? 'active' : ''}`}
              onClick={() => setActiveTab('stc')}
            >
              <div className="socialeg-sidebar-item-left">
                <Calculator size={16} />
                <span>Solde Tout Compte</span>
              </div>
              <span className="socialeg-item-badge">CCIB</span>
            </div>

            <div 
              className={`socialeg-sidebar-item ${activeTab === 'cdd' ? 'active' : ''}`}
              onClick={() => setActiveTab('cdd')}
            >
              <div className="socialeg-sidebar-item-left">
                <AlertTriangle size={16} />
                <span>Audit CDD & Requalification</span>
              </div>
              <span className="socialeg-item-badge">2 ans max</span>
            </div>

            <div 
              className={`socialeg-sidebar-item ${activeTab === 'cnps' ? 'active' : ''}`}
              onClick={() => setActiveTab('cnps')}
            >
              <div className="socialeg-sidebar-item-left">
                <ShieldCheck size={16} />
                <span>Barèmes CNPS Retraite</span>
              </div>
            </div>

            <div 
              className={`socialeg-sidebar-item ${activeTab === 'dossiers' ? 'active' : ''}`}
              onClick={() => setActiveTab('dossiers')}
            >
              <div className="socialeg-sidebar-item-left">
                <FolderOpen size={16} />
                <span>Dossiers & Salariés</span>
              </div>
              <span className="socialeg-item-badge">{dossiersSalaries.length}</span>
            </div>

            <div 
              className={`socialeg-sidebar-item ${activeTab === 'contrats' ? 'active' : ''}`}
              onClick={() => setActiveTab('contrats')}
            >
              <div className="socialeg-sidebar-item-left">
                <FileText size={16} />
                <span>Générateur d'Actes RH</span>
              </div>
            </div>

            <div 
              className={`socialeg-sidebar-item ${activeTab === 'conventions' ? 'active' : ''}`}
              onClick={() => setActiveTab('conventions')}
            >
              <div className="socialeg-sidebar-item-left">
                <Building size={16} />
                <span>14 Conventions Sectorielles</span>
              </div>
            </div>
          </div>

          {/* SECTION C : ESPACE PERSONNEL & COLLABORATIF (STYLE NOTION) */}
          <div className="socialeg-sidebar-group">
            <div className="socialeg-group-title">
              <span>Espace de travail</span>
              <button 
                className="socialeg-group-action-btn"
                onClick={ajouterPageNotion}
                title="Ajouter une nouvelle page"
              >
                <Plus size={14} />
              </button>
            </div>

            {notionPages.map((page) => (
              <div 
                key={page.id}
                className={`socialeg-sidebar-item ${activeTab === page.id ? 'active' : ''}`}
                onClick={() => setActiveTab(page.id)}
              >
                <div className="socialeg-sidebar-item-left">
                  <span className="notion-doc-icon">{page.icon}</span>
                  <span>{page.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Profil Entreprise & Retour Landing */}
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

      {/* 2. ESPACE DE TRAVAIL PRINCIPAL AVEC CONTENU CENTRÉ ET SANS HARD TOPBAR */}
      <main className="socialeg-main-viewport">
        <div className="socialeg-content-centered">
          
          {/* Breadcrumb inline seamlessly integrated without a top border box */}
          <div className="socialeg-seamless-header">
            <div className="socialeg-breadcrumbs-inline">
              <Link to="/" className="socialeg-breadcrumb-link">Socialeg</Link>
              <span>/</span>
              <span className="socialeg-breadcrumb-active">
                {activeTab === 'home' && 'Vue d\'ensemble du Workspace'}
                {activeTab === 'actualites' && 'Veille & Actualités du Droit Social'}
                {activeTab === 'textes' && 'Codes & Textes Officiels Ivoiriens'}
                {activeTab === 'stc' && 'Simulateur Solde de Tout Compte (CCIB)'}
                {activeTab === 'cdd' && 'Audit Risque Requalification CDD'}
                {activeTab === 'cnps' && 'Vérificateur d\'Assiette CNPS'}
                {activeTab === 'dossiers' && 'Dossiers & Salariés'}
                {activeTab === 'contrats' && 'Générateur d\'Actes RH'}
                {activeTab === 'conventions' && '14 Conventions Sectorielles'}
                {activeTab.startsWith('notion-') && 'Page de travail personnelle'}
              </span>
            </div>

            <div className="socialeg-page-title-row">
              <div>
                <h1 className="socialeg-page-title">
                  {activeTab === 'home' && 'Espace Juridique & Outils RH'}
                  {activeTab === 'actualites' && 'Veille & Actualités Juridiques'}
                  {activeTab === 'textes' && 'Bibliothèque Légale Ivoirienne'}
                  {activeTab === 'stc' && 'Solde de Tout Compte'}
                  {activeTab === 'cdd' && 'Audit CDD & Requalification'}
                  {activeTab === 'cnps' && 'Barèmes Officiels CNPS'}
                  {activeTab === 'dossiers' && 'Dossiers & Salariés'}
                  {activeTab === 'contrats' && 'Générateur d\'Actes RH'}
                  {activeTab === 'conventions' && '14 Conventions Sectorielles'}
                  {activeTab.startsWith('notion-') && (notionPages.find(p => p.id === activeTab)?.title || 'Espace de Travail')}
                </h1>
                <p className="socialeg-page-desc">
                  {activeTab === 'home' && 'Pilotez la conformité sociale de votre entreprise, vos simulations de rupture et vos dossiers RH.'}
                  {activeTab === 'actualites' && 'Dernières réformes, décrets et évolutions jurisprudentielles en République de Côte d\'Ivoire.'}
                  {activeTab === 'textes' && 'Code du travail, Code de prévoyance sociale et décrets d\'application consolidés.'}
                  {activeTab === 'stc' && 'Calcul certifié conforme à la Convention Collective Interprofessionnelle (CCIB) et à la Loi n° 2015-532.'}
                  {activeTab === 'cdd' && 'Contrôle légal de la durée maximale de 2 ans et des motifs de recours aux contrats à durée déterminée.'}
                  {activeTab === 'cnps' && 'Vérification en temps réel des assiettes et plafonds de cotisation sociale applicables.'}
                  {activeTab === 'dossiers' && 'Historique des calculs validés, fiches salariés et attestations de conformité générées.'}
                  {activeTab === 'contrats' && 'Création d\'attestations de travail, certificats et notifications de fin de contrat.'}
                  {activeTab === 'conventions' && 'Grilles de salaires minima, classifications et primes des 14 branches professionnelles.'}
                  {activeTab.startsWith('notion-') && 'Page collaborative éditable pour vos notes internes, fiches de synthèse et procédures.'}
                </p>
              </div>

              {/* Actions contextuelles déplacées intelligemment selon la page */}
              {activeTab === 'stc' && (
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    className="socialeg-btn-pill"
                    onClick={() => {
                      alert("Exportation du dossier au format PDF certifié conforme au droit ivoirien...");
                    }}
                  >
                    <Download size={14} />
                    <span>Exporter Rapport PDF</span>
                  </button>
                  <button 
                    className="socialeg-btn-pill primary"
                    onClick={() => {
                      setSalaireBase(500000);
                      setAncienneteAnnees(3);
                      setStatut('cadre');
                      setMotifDepart('licenciement');
                      setPreavisEffectue('non');
                    }}
                  >
                    <Plus size={14} />
                    <span>Nouveau Calcul</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* VUE : VUE D'ENSEMBLE (HOME WORKSPACE) */}
          {activeTab === 'home' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '32px' }}>
                <div 
                  className="socialeg-card" 
                  style={{ marginBottom: 0, cursor: 'pointer' }}
                  onClick={() => setActiveTab('stc')}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--ws-stone-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Calculator size={20} color="var(--ws-text-black)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: 800 }}>Simulateur STC</div>
                      <div style={{ fontSize: '12px', color: 'var(--ws-text-muted)' }}>Convention CCIB</div>
                    </div>
                  </div>
                  <p style={{ fontSize: '13.5px', color: 'var(--ws-text-muted)', margin: 0, lineHeight: 1.5 }}>
                    Évaluez instantanément les indemnités de rupture et préavis selon le barème officiel.
                  </p>
                </div>

                <div 
                  className="socialeg-card" 
                  style={{ marginBottom: 0, cursor: 'pointer' }}
                  onClick={() => setActiveTab('cdd')}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--ws-stone-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <AlertTriangle size={20} color="var(--ws-text-black)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: 800 }}>Audit CDD</div>
                      <div style={{ fontSize: '12px', color: 'var(--ws-text-muted)' }}>Risque de requalification</div>
                    </div>
                  </div>
                  <p style={{ fontSize: '13.5px', color: 'var(--ws-text-muted)', margin: 0, lineHeight: 1.5 }}>
                    Contrôlez les renouvellements successifs et le plafond de 2 ans pour éviter les contentieux.
                  </p>
                </div>

                <div 
                  className="socialeg-card" 
                  style={{ marginBottom: 0, cursor: 'pointer' }}
                  onClick={() => setActiveTab('cnps')}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--ws-stone-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <ShieldCheck size={20} color="var(--ws-text-black)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: 800 }}>Cotisations CNPS</div>
                      <div style={{ fontSize: '12px', color: 'var(--ws-text-muted)' }}>Plafonds 2026</div>
                    </div>
                  </div>
                  <p style={{ fontSize: '13.5px', color: 'var(--ws-text-muted)', margin: 0, lineHeight: 1.5 }}>
                    Plafond retraite à 3 375 000 FCFA et taux de cotisations patronales / salariales.
                  </p>
                </div>
              </div>

              <div className="socialeg-section-header">
                <h3 className="socialeg-section-title">Derniers dossiers RH enregistrés</h3>
                <button 
                  className="socialeg-btn-pill sm"
                  onClick={() => setActiveTab('dossiers')}
                >
                  Voir tous les dossiers
                </button>
              </div>

              <div className="socialeg-table-card">
                <table className="socialeg-table">
                  <thead>
                    <tr>
                      <th>Identifiant</th>
                      <th>Salarié</th>
                      <th>Poste</th>
                      <th>Motif</th>
                      <th>Montant Validé</th>
                      <th>Conformité</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dossiersSalaries.map((d) => (
                      <tr key={d.id}>
                        <td style={{ fontWeight: 700, color: 'var(--ws-text-black)' }}>{d.id}</td>
                        <td style={{ fontWeight: 600 }}>{d.nom}</td>
                        <td>{d.poste}</td>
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

          {/* VUE : SOLDE DE TOUT COMPTE (STC) */}
          {activeTab === 'stc' && (
            <div>
              <div className="socialeg-card">
                <div className="socialeg-card-header">
                  <div>
                    <h2 className="socialeg-card-title">Paramètres de rupture du contrat</h2>
                    <p className="socialeg-card-subtitle">
                      Calcul automatique selon les articles 16.7 et 18 de la Convention Collective Interprofessionnelle.
                    </p>
                  </div>
                  <span className="socialeg-law-badge">
                    Article 16.7 CCIB
                  </span>
                </div>

                <div className="socialeg-form-grid">
                  <div className="socialeg-input-group">
                    <label className="socialeg-label">Salaire Brut Mensuel Moyen (FCFA)</label>
                    <input 
                      type="number" 
                      className="socialeg-input" 
                      value={salaireBase}
                      onChange={(e) => setSalaireBase(Number(e.target.value))}
                    />
                  </div>

                  <div className="socialeg-input-group">
                    <label className="socialeg-label">Ancienneté du Salarié (Années)</label>
                    <input 
                      type="number" 
                      className="socialeg-input" 
                      value={ancienneteAnnees}
                      onChange={(e) => setAncienneteAnnees(Number(e.target.value))}
                    />
                  </div>

                  <div className="socialeg-input-group">
                    <label className="socialeg-label">Catégorie Socioprofessionnelle</label>
                    <select 
                      className="socialeg-select" 
                      value={statut}
                      onChange={(e) => setStatut(e.target.value)}
                    >
                      <option value="cadre">Cadre / Ingénieur (Préavis 3 mois)</option>
                      <option value="employe">Agent de maîtrise / Employé (Préavis 2 mois)</option>
                      <option value="ouvrier">Ouvrier qualifié (Préavis 1 mois)</option>
                    </select>
                  </div>

                  <div className="socialeg-input-group">
                    <label className="socialeg-label">Motif de Rupture</label>
                    <select 
                      className="socialeg-select" 
                      value={motifDepart}
                      onChange={(e) => setMotifDepart(e.target.value)}
                    >
                      <option value="licenciement">Licenciement (Personnel / Économique)</option>
                      <option value="demission">Démission du Salarié</option>
                      <option value="retraite">Départ à la Retraite</option>
                    </select>
                  </div>

                  <div className="socialeg-input-group">
                    <label className="socialeg-label">Le préavis a-t-il été travaillé ?</label>
                    <select 
                      className="socialeg-select" 
                      value={preavisEffectue}
                      onChange={(e) => setPreavisEffectue(e.target.value)}
                    >
                      <option value="non">Non (Indemnité compensatrice due)</option>
                      <option value="oui">Oui (Préavis exécuté et rémunéré)</option>
                    </select>
                  </div>
                </div>

                {/* Box de Synthèse et Résultat du Calcul */}
                <div className="socialeg-result-box">
                  <div className="socialeg-result-header">
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ws-text-muted)', textTransform: 'uppercase' }}>
                        Montant Total Brut Estimé du Solde de Tout Compte
                      </div>
                      <div className="socialeg-total-amount">
                        {totalSTC.toLocaleString('fr-FR')} FCFA
                      </div>
                    </div>
                    <button 
                      className="socialeg-btn-pill primary"
                      onClick={() => {
                        const newDossier = {
                          id: `DOS-2026-0${dossiersSalaries.length + 82}`,
                          nom: 'Salarié Simulation',
                          poste: statut === 'cadre' ? 'Cadre d\'entreprise' : 'Collaborateur',
                          statut: statut === 'cadre' ? 'Cadre' : 'Employé',
                          motif: motifDepart === 'licenciement' ? 'Licenciement' : 'Départ',
                          total: `${totalSTC.toLocaleString('fr-FR')} FCFA`,
                          date: "À l'instant",
                          statutBadge: 'Conforme CCIB'
                        };
                        setDossiersSalaries([newDossier, ...dossiersSalaries]);
                        alert(`Dossier enregistré avec succès sous la référence ${newDossier.id} !`);
                      }}
                    >
                      <CheckCircle2 size={15} />
                      <span>Enregistrer dans les Dossiers Salariés</span>
                    </button>
                  </div>

                  <div className="socialeg-breakdown-row">
                    <span>1. Indemnité de Licenciement ({ancienneteAnnees <= 5 ? '30%' : '35%'} du salaire selon barème CCIB)</span>
                    <span style={{ fontWeight: 700, color: 'var(--ws-text-black)' }}>{indemniteLicenciement.toLocaleString('fr-FR')} FCFA</span>
                  </div>

                  <div className="socialeg-breakdown-row">
                    <span>2. Indemnité compensatrice de préavis ({statut === 'cadre' ? '3 mois' : '1 à 2 mois'})</span>
                    <span style={{ fontWeight: 700, color: 'var(--ws-text-black)' }}>{indemnitePreavis.toLocaleString('fr-FR')} FCFA</span>
                  </div>

                  <div className="socialeg-breakdown-row">
                    <span>3. Indemnité compensatrice de congés payés non pris (provision)</span>
                    <span style={{ fontWeight: 700, color: 'var(--ws-text-black)' }}>{congesPayes.toLocaleString('fr-FR')} FCFA</span>
                  </div>
                </div>
              </div>

              {/* Table des simulations récentes */}
              <div style={{ marginTop: '36px' }}>
                <div className="socialeg-section-header">
                  <h3 className="socialeg-section-title">Dossiers et simulations récentes de l'entreprise</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '13px', color: 'var(--ws-text-muted)' }}>Exportable en bordereau RH</span>
                    <button 
                      className="socialeg-btn-pill sm"
                      onClick={() => alert("Exportation du tableau Excel...")}
                    >
                      <Download size={13} />
                      <span>Excel</span>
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
            </div>
          )}

          {/* VUE : DOSSIERS & SALARIÉS */}
          {activeTab === 'dossiers' && (
            <div>
              <div className="socialeg-section-header">
                <h3 className="socialeg-section-title">Tous les dossiers salariés certifiés</h3>
                <button 
                  className="socialeg-btn-pill primary sm"
                  onClick={() => setActiveTab('stc')}
                >
                  <Plus size={14} />
                  <span>Nouveau Dossier</span>
                </button>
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

          {/* VUE : AUDIT CDD & REQUALIFICATION */}
          {activeTab === 'cdd' && (
            <div className="socialeg-card">
              <div className="socialeg-card-header">
                <div>
                  <h2 className="socialeg-card-title">Audit de Risque de Requalification des Contrats CDD</h2>
                  <p className="socialeg-card-subtitle">
                    En Côte d'Ivoire, l'article 15.4 du Code du travail interdit le renouvellement d'un CDD au-delà de 2 ans sous peine de requalification immédiate en CDI.
                  </p>
                </div>
                <span className="socialeg-law-badge">Article 15.4 Code Travail</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
                <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '16px', padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#b91c1c', fontWeight: 800, marginBottom: '10px' }}>
                    <AlertTriangle size={20} />
                    <span>Alerte Rupture Abusive</span>
                  </div>
                  <p style={{ fontSize: '14px', color: '#7f1d1d', margin: 0, lineHeight: 1.6 }}>
                    Si vous mettez fin à un CDD avant son terme sans faute lourde, vous devez verser l'intégralité des rémunérations restant dues jusqu'au terme prévu par le contrat.
                  </p>
                </div>

                <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '16px', padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#15803d', fontWeight: 800, marginBottom: '10px' }}>
                    <CheckCircle2 size={20} />
                    <span>Formalisme Obligatoire</span>
                  </div>
                  <p style={{ fontSize: '14px', color: '#14532d', margin: 0, lineHeight: 1.6 }}>
                    Tout contrat à durée déterminée doit impérativement faire l'objet d'un écrit mentionnant expressément la date d'échéance ou la clause de fin d'ouvrage.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* VUE : BARÈMES CNPS RETRAITE */}
          {activeTab === 'cnps' && (
            <div className="socialeg-card">
              <div className="socialeg-card-header">
                <div>
                  <h2 className="socialeg-card-title">Barèmes Officiels de Prévoyance Sociale (CNPS Côte d'Ivoire)</h2>
                  <p className="socialeg-card-subtitle">
                    Assiettes et plafonds de cotisation en vigueur pour la déclaration mensuelle ou trimestrielle de vos salariés.
                  </p>
                </div>
                <span className="socialeg-law-badge">Décret CNPS 2026</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                <div style={{ border: '1px solid var(--ws-stone-border)', borderRadius: '16px', padding: '24px', background: 'var(--ws-stone-bg)' }}>
                  <div style={{ fontSize: '12px', color: 'var(--ws-text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Régime Retraite</div>
                  <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--ws-text-black)', margin: '10px 0' }}>14%</div>
                  <div style={{ fontSize: '13px', color: 'var(--ws-text-muted)' }}>Employeur : 7,7% • Salarié : 6,3%</div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--ws-accent-green)', marginTop: '12px' }}>Plafond : 3 375 000 FCFA/mois</div>
                </div>

                <div style={{ border: '1px solid var(--ws-stone-border)', borderRadius: '16px', padding: '24px', background: 'var(--ws-stone-bg)' }}>
                  <div style={{ fontSize: '12px', color: 'var(--ws-text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Prestations Familiales</div>
                  <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--ws-text-black)', margin: '10px 0' }}>5,75%</div>
                  <div style={{ fontSize: '13px', color: 'var(--ws-text-muted)' }}>À la charge exclusive de l'employeur</div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--ws-accent-green)', marginTop: '12px' }}>Plafond : 70 000 FCFA/mois</div>
                </div>

                <div style={{ border: '1px solid var(--ws-stone-border)', borderRadius: '16px', padding: '24px', background: 'var(--ws-stone-bg)' }}>
                  <div style={{ fontSize: '12px', color: 'var(--ws-text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Accidents du Travail</div>
                  <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--ws-text-black)', margin: '10px 0' }}>2% à 5%</div>
                  <div style={{ fontSize: '13px', color: 'var(--ws-text-muted)' }}>Selon le taux de risque d'activité</div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--ws-accent-green)', marginTop: '12px' }}>Plafond : 70 000 FCFA/mois</div>
                </div>
              </div>
            </div>
          )}

          {/* VUE : 14 CONVENTIONS COLLECTIVES */}
          {activeTab === 'conventions' && (
            <div className="socialeg-card">
              <div className="socialeg-card-header">
                <div>
                  <h2 className="socialeg-card-title">Les 14 Conventions Collectives Ivoiriennes Indexées</h2>
                  <p className="socialeg-card-subtitle">
                    Intégration complète des grilles salariales, primes d'ancienneté et classifications sectorielles.
                  </p>
                </div>
                <span className="socialeg-law-badge">Index National</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                {[
                  { nom: 'Bâtiment et Travaux Publics (BTP)', code: 'BTP-CI', articles: '58 articles', badge: 'Grille Salaires' },
                  { nom: 'Banques et Établissements Financiers', code: 'BANQUE-CI', articles: '72 articles', badge: 'Primes & Avantages' },
                  { nom: 'Commerce et Distribution', code: 'COMMERCE-CI', articles: '64 articles', badge: 'Heures sup' },
                  { nom: 'Industries Mécaniques et Métallurgie', code: 'METALLURGIE-CI', articles: '51 articles', badge: 'Classifications' },
                  { nom: 'Télécommunications et NTIC', code: 'TELECOM-CI', articles: '45 articles', badge: 'Télétravail' },
                  { nom: 'Transport Terrestre et Logistique', code: 'TRANSPORT-CI', articles: '60 articles', badge: 'Indemnités Route' }
                ].map((c, i) => (
                  <div key={i} style={{ padding: '18px 22px', border: '1px solid var(--ws-stone-border)', borderRadius: '14px', background: 'var(--ws-stone-bg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '14.5px', fontWeight: 700, color: 'var(--ws-text-black)' }}>{c.nom}</div>
                      <div style={{ fontSize: '12.5px', color: 'var(--ws-text-muted)', marginTop: '3px' }}>{c.code} • {c.articles}</div>
                    </div>
                    <span style={{ fontSize: '11px', fontWeight: 700, background: '#ffffff', color: 'var(--ws-text-black)', padding: '4px 10px', borderRadius: '9999px', border: '1px solid var(--ws-stone-border)' }}>
                      {c.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VUE : GÉNÉRATEUR D'ACTES RH */}
          {activeTab === 'contrats' && (
            <div className="socialeg-card">
              <div className="socialeg-card-header">
                <div>
                  <h2 className="socialeg-card-title">Générateur d'Actes & Attestations RH</h2>
                  <p className="socialeg-card-subtitle">
                    Modèles juridiquement verrouillés conformes aux lois ivoiriennes.
                  </p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                {[
                  { title: 'Certificat de Travail Obligatoire', desc: 'Article 16.14 du Code du travail, remise obligatoire sous 48h.' },
                  { title: 'Lettre de Notification de Licenciement', desc: 'Respect des mentions requises : motif légitime et préavis.' },
                  { title: 'Reçu pour Solde de Tout Compte', desc: 'Mention de l\'effet libératoire et délai légal de forclusion.' },
                  { title: 'Accord de Rupture Conventionnelle', desc: 'Protocole transactionnel homologable devant l\'inspection du travail.' }
                ].map((item, i) => (
                  <div key={i} style={{ padding: '20px', border: '1px solid var(--ws-stone-border)', borderRadius: '16px', background: 'var(--ws-stone-bg)' }}>
                    <div style={{ fontSize: '15px', fontWeight: 700, marginBottom: '6px' }}>{item.title}</div>
                    <p style={{ fontSize: '13px', color: 'var(--ws-text-muted)', margin: '0 0 16px 0', lineHeight: 1.4 }}>{item.desc}</p>
                    <button 
                      className="socialeg-btn-pill primary sm"
                      onClick={() => alert(`Génération du modèle : ${item.title}...`)}
                    >
                      Générer le document
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VUE : PAGES DE TYPE NOTION (ESPACE COLLABORATIF) */}
          {activeTab.startsWith('notion-') && (
            <div className="socialeg-card">
              <div className="socialeg-card-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span style={{ fontSize: '32px' }}>
                    {notionPages.find(p => p.id === activeTab)?.icon || '📄'}
                  </span>
                  <div>
                    <h2 className="socialeg-card-title">
                      {notionPages.find(p => p.id === activeTab)?.title}
                    </h2>
                    <p className="socialeg-card-subtitle">
                      {notionPages.find(p => p.id === activeTab)?.date} • Espace documentaire interne de l'entreprise
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button 
                    className="socialeg-btn-pill sm"
                    onClick={() => alert("Note partagée avec l'équipe RH")}
                  >
                    Partager
                  </button>
                  <button 
                    className="socialeg-btn-pill primary sm"
                    onClick={() => alert("Sauvegarde automatique active.")}
                  >
                    Enregistrer
                  </button>
                </div>
              </div>

              <div style={{ minHeight: '300px', border: '1px dashed var(--ws-stone-border)', borderRadius: '14px', padding: '24px', background: 'var(--ws-stone-bg)' }}>
                <p style={{ fontSize: '14.5px', color: 'var(--ws-text-black)', lineHeight: 1.7, margin: 0 }}>
                  Tapez du texte ou organisez vos notes relatives à cette page. Cet espace permet d'archiver vos analyses de conformité, vos comptes rendus de commissions paritaires et vos procédures internes de paie.
                </p>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* 3. MODAL PALETTE DE COMMANDES INTELLIGENTE (⌘K COMMAND PALETTE) */}
      {isCmdOpen && (
        <div className="socialeg-cmd-overlay" onClick={() => setIsCmdOpen(false)}>
          <div className="socialeg-cmd-modal" onClick={(e) => e.stopPropagation()}>
            <div className="socialeg-cmd-header">
              <Search size={18} color="var(--ws-text-muted)" />
              <input 
                type="text" 
                className="socialeg-cmd-input" 
                placeholder="Rechercher une action, un article de loi, un simulateur..."
                value={cmdSearch}
                onChange={(e) => setCmdSearch(e.target.value)}
                autoFocus
              />
              <kbd className="socialeg-cmd-kbd">ESC</kbd>
            </div>

            <div className="socialeg-cmd-results">
              <div 
                className="socialeg-cmd-item"
                onClick={() => { setActiveTab('stc'); setIsCmdOpen(false); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Calculator size={16} />
                  <span>Calculer un Solde de Tout Compte (CCIB)</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--ws-text-muted)' }}>Simulateur RH</span>
              </div>

              <div 
                className="socialeg-cmd-item"
                onClick={() => { setActiveTab('cdd'); setIsCmdOpen(false); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <AlertTriangle size={16} />
                  <span>Auditer un contrat CDD (Limite 2 ans)</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--ws-text-muted)' }}>Conformité</span>
              </div>

              <div 
                className="socialeg-cmd-item"
                onClick={() => { setActiveTab('cnps'); setIsCmdOpen(false); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <ShieldCheck size={16} />
                  <span>Consulter le plafond CNPS Retraite (3 375 000 FCFA)</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--ws-text-muted)' }}>Prévoyance</span>
              </div>

              <div 
                className="socialeg-cmd-item"
                onClick={() => { setActiveTab('conventions'); setIsCmdOpen(false); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Building size={16} />
                  <span>Explorer les conventions BTP, Banques, Commerce</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--ws-text-muted)' }}>Conventions</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
