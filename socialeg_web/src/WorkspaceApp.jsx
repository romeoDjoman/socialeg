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
  BookOpen,
  Calendar,
  Gift
} from 'lucide-react';
import './styles/socialeg-desktop.css';

export default function WorkspaceApp() {
  // Navigation simplifiée : uniquement le Simulateur et l'Historique des Dossiers Salariés
  const [activeTab, setActiveTab] = useState('stc');
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [cmdSearch, setCmdSearch] = useState('');

  // Sidebar resizable state (min 220px, max 420px, default 260px)
  const [sidebarWidth, setSidebarWidth] = useState(260);
  const [isResizing, setIsResizing] = useState(false);
  const resizerRef = useRef(null);

  // =========================================================================
  // PARAMÈTRES DU SIMULATEUR D'INDEMNITÉS & DROITS DE RUPTURE (LOI N° 2015-532 & CCIB)
  // Conforme au cas pratique et barèmes officiels (Décrets 96-200 / 96-201)
  // =========================================================================
  const [salaireBase, setSalaireBase] = useState(475000); // Salaire Moyen Mensuel (SMM)
  const [ancienneteAnnees, setAncienneteAnnees] = useState(14); // Années de présence
  const [statut, setStatut] = useState('employe'); // 'cadre' | 'employe' | 'ouvrier'
  const [motifDepart, setMotifDepart] = useState('licenciement'); // 'licenciement' | 'faute_lourde' | 'demission' | 'rupture_conventionnelle' | 'retraite'
  const [preavisMois, setPreavisMois] = useState(3); // Durée légale ou contractuelle
  const [preavisEffectue, setPreavisEffectue] = useState('non'); // 'oui' (travaillé) | 'non' (indemnité compensatrice due)
  
  // Congés payés
  const [moisDepuisDernierConge, setMoisDepuisDernierConge] = useState(7); // Mois de travail effectif
  const [joursCongesAcquis, setJoursCongesAcquis] = useState(16); // Calculé automatiquement ou personnalisé
  const [modeCalculCongesAuto, setModeCalculCongesAuto] = useState(true);

  // Salaire du dernier mois de présence effective
  const [inclureSalairePresence, setInclureSalairePresence] = useState(true);
  const [salairePresenceMontant, setSalairePresenceMontant] = useState(475000);

  // Gratification de fin d'année
  const [inclureGratification, setInclureGratification] = useState(false);
  const [gratificationMontant, setGratificationMontant] = useState(0);

  // Dommages et intérêts pour licenciement abusif (art. 18 loi 2015-532, max 20 mois)
  const [estLicenciementAbusif, setEstLicenciementAbusif] = useState(false);
  const [moisPrejudiceAbusif, setMoisPrejudiceAbusif] = useState(6);

  // Synchronisation automatique des jours de congés : 2,2 jours / mois
  useEffect(() => {
    if (modeCalculCongesAuto) {
      const calculJours = moisDepuisDernierConge * 2.2;
      setJoursCongesAcquis(Math.round(calculJours));
    }
  }, [moisDepuisDernierConge, modeCalculCongesAuto]);

  // Synchronisation du salaire de présence avec le SMM par défaut
  useEffect(() => {
    if (inclureSalairePresence) {
      setSalairePresenceMontant(salaireBase);
    }
  }, [salaireBase, inclureSalairePresence]);

  // =========================================================================
  // CALCULS LÉGAUX DÉTAILLÉS (CONFORME CAS PRATIQUE OFFICIEL)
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

  // Indemnité compensatrice de préavis
  const calculerIndemnitePreavis = () => {
    if (preavisEffectue === 'oui') return 0;
    if (motifDepart === 'faute_lourde' || motifDepart === 'demission') return 0;
    return Math.round(salaireBase * preavisMois);
  };
  const indemnitePreavis = calculerIndemnitePreavis();

  // Indemnité compensatrice de congés payés
  const salaireJournalier = Math.floor(salaireBase / 30);
  const indemniteCongesPayes = Math.round(salaireJournalier * joursCongesAcquis);

  // Salaire de présence effective
  const salairePresence = inclureSalairePresence ? salairePresenceMontant : 0;

  // Gratification
  const gratification = inclureGratification ? Number(gratificationMontant) : 0;

  // Dommages et intérêts pour licenciement abusif (plafonnés à 20 mois)
  const indemnitesAbusives = (estLicenciementAbusif && motifDepart !== 'demission' && motifDepart !== 'faute_lourde')
    ? Math.round(salaireBase * Math.min(Math.max(moisPrejudiceAbusif, 1), 20))
    : 0;

  // Total général du solde de tout compte
  const totalSTC = (
    salairePresence +
    indemniteLicenciement +
    indemnitePreavis +
    indemniteCongesPayes +
    gratification +
    indemnitesAbusives
  );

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

  // Charger le cas pratique officiel (475 000 FCFA, 14 ans, 7 mois congés, 3 mois préavis)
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
  };

  return (
    <div className="socialeg-desktop-app">
      {/* 1. SIDEBAR ÉPURÉE CENTRÉE EXCLUSIVEMENT SUR LE SIMULATEUR */}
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
          {/* Brand header - "Socialeg" */}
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
              <span>Rechercher...</span>
            </div>
            <kbd className="socialeg-cmd-kbd">⌘K</kbd>
          </button>

          {/* MENU UNIQUE : OUTIL PRINCIPAL */}
          <div className="socialeg-sidebar-group">
            <div className="socialeg-group-title">Outil Métier</div>
            
            <div 
              className={`socialeg-sidebar-item ${activeTab === 'stc' ? 'active' : ''}`}
              onClick={() => setActiveTab('stc')}
            >
              <div className="socialeg-sidebar-item-left">
                <Calculator size={16} />
                <span>Simulateur STC & Licenciement</span>
              </div>
              <span className="socialeg-item-badge">Loi 2015</span>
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

      {/* 2. ESPACE DE TRAVAIL PRINCIPAL AVEC LE SIMULATEUR SEUL */}
      <main className="socialeg-main-viewport">
        <div className="socialeg-content-centered">
          
          {/* Breadcrumb inline seamlessly integrated without a top border box */}
          <div className="socialeg-seamless-header">
            <div className="socialeg-breadcrumbs-inline">
              <Link to="/" className="socialeg-breadcrumb-link">Socialeg</Link>
              <span>/</span>
              <span className="socialeg-breadcrumb-active">
                {activeTab === 'stc' ? 'Simulateur d\'Indemnités de Licenciement & STC' : 'Dossiers Salariés & Historique des Calculs'}
              </span>
            </div>

            <div className="socialeg-page-title-row">
              <div>
                <h1 className="socialeg-page-title">
                  {activeTab === 'stc' ? 'Simulateur d\'Indemnités & Droits de Licenciement' : 'Dossiers & Calculs Validés'}
                </h1>
                <p className="socialeg-page-desc">
                  {activeTab === 'stc' 
                    ? 'Calcul officiel et automatisé selon la Loi n° 2015-532 du 20 juillet 2015, les Décrets n° 96-200 / 96-201 et la Convention Collective Interprofessionnelle (CCIB).'
                    : 'Historique des simulations enregistrées, attestations et soldes de tout compte certifiés.'}
                </p>
              </div>

              {/* Actions contextuelles */}
              {activeTab === 'stc' && (
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button 
                    className="socialeg-btn-pill"
                    onClick={chargerCasPratiqueOfficiel}
                    title="Charger l'exemple : Comptable 14 ans, SMM 475 000 FCFA"
                  >
                    <BookOpen size={14} />
                    <span>Charger le cas pratique type</span>
                  </button>
                  <button 
                    className="socialeg-btn-pill"
                    onClick={() => {
                      alert(`Export PDF Certifié généré :\n• Salarié : SMM ${salaireBase.toLocaleString('fr-FR')} FCFA\n• Ancienneté : ${ancienneteAnnees} ans\n• Indemnité de licenciement : ${indemniteLicenciement.toLocaleString('fr-FR')} FCFA\n• Préavis : ${indemnitePreavis.toLocaleString('fr-FR')} FCFA\n• Congés payés : ${indemniteCongesPayes.toLocaleString('fr-FR')} FCFA\n• Total STC : ${totalSTC.toLocaleString('fr-FR')} FCFA`);
                    }}
                  >
                    <Download size={14} />
                    <span>Exporter Rapport PDF</span>
                  </button>
                  <button 
                    className="socialeg-btn-pill primary"
                    onClick={() => {
                      setSalaireBase(500000);
                      setAncienneteAnnees(5);
                      setStatut('cadre');
                      setMotifDepart('licenciement');
                      setPreavisMois(3);
                      setPreavisEffectue('non');
                      setMoisDepuisDernierConge(6);
                      setModeCalculCongesAuto(true);
                      setInclureSalairePresence(true);
                      setInclureGratification(false);
                      setEstLicenciementAbusif(false);
                    }}
                  >
                    <Plus size={14} />
                    <span>Réinitialiser</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* VUE PRINCIPALE : LE SIMULATEUR COMPLET */}
          {activeTab === 'stc' && (
            <div>
              {/* Carte Formulaire Paramètres Salarié & Rupture */}
              <div className="socialeg-card">
                <div className="socialeg-card-header">
                  <div>
                    <h2 className="socialeg-card-title">1. Paramètres de rupture & Données contractuelles</h2>
                    <p className="socialeg-card-subtitle">
                      Base légale : Loi n° 2015-532 du 20 juillet 2015 et Décrets n° 96-200 et n° 96-201 du 7 mars 1996.
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span className="socialeg-law-badge">
                      Loi n° 2015-532
                    </span>
                    <span className="socialeg-law-badge">
                      Décret 96-200/201
                    </span>
                  </div>
                </div>

                <div className="socialeg-form-grid">
                  {/* Salaire Moyen Mensuel */}
                  <div className="socialeg-input-group">
                    <label className="socialeg-label">
                      Salaire Moyen Mensuel - SMM (FCFA)
                    </label>
                    <input 
                      type="number" 
                      className="socialeg-input" 
                      value={salaireBase}
                      onChange={(e) => setSalaireBase(Number(e.target.value))}
                      placeholder="Ex: 475 000"
                    />
                    <span style={{ fontSize: '11px', color: 'var(--ws-text-muted)' }}>
                      Moyenne des 12 derniers mois (ou salaires effectifs)
                    </span>
                  </div>

                  {/* Ancienneté en Années */}
                  <div className="socialeg-input-group">
                    <label className="socialeg-label">Ancienneté du Salarié (Années de présence)</label>
                    <input 
                      type="number" 
                      className="socialeg-input" 
                      value={ancienneteAnnees}
                      onChange={(e) => setAncienneteAnnees(Number(e.target.value))}
                      placeholder="Ex: 14"
                    />
                    <span style={{ fontSize: '11px', color: 'var(--ws-text-muted)' }}>
                      Tranches : 1 à 5 ans (30%), 6 à 10 ans (35%), &gt;10 ans (40%)
                    </span>
                  </div>

                  {/* Statut / Catégorie */}
                  <div className="socialeg-input-group">
                    <label className="socialeg-label">Statut & Catégorie Socioprofessionnelle</label>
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
                      <option value="cadre">Cadre / Ingénieur (Préavis d'usage : 3 mois)</option>
                      <option value="employe">Agent de maîtrise / Employé (Comptable, etc.)</option>
                      <option value="ouvrier">Ouvrier qualifié ou manœuvre</option>
                    </select>
                  </div>

                  {/* Motif de Rupture */}
                  <div className="socialeg-input-group">
                    <label className="socialeg-label">Motif de Rupture du Contrat</label>
                    <select 
                      className="socialeg-select" 
                      value={motifDepart}
                      onChange={(e) => setMotifDepart(e.target.value)}
                    >
                      <option value="licenciement">Licenciement (Personnel, Économique, Faute sérieuse)</option>
                      <option value="rupture_conventionnelle">Rupture conventionnelle (Accord amiable)</option>
                      <option value="retraite">Départ ou Mise à la Retraite</option>
                      <option value="demission">Démission volontaire du salarié</option>
                      <option value="faute_lourde">Licenciement pour Faute Lourde (Privatif d'indemnités)</option>
                    </select>
                  </div>

                  {/* Préavis contractuel (Mois) */}
                  <div className="socialeg-input-group">
                    <label className="socialeg-label">Durée du Préavis mentionnée au Contrat (Mois)</label>
                    <input 
                      type="number" 
                      className="socialeg-input" 
                      value={preavisMois}
                      onChange={(e) => setPreavisMois(Number(e.target.value))}
                      placeholder="Ex: 3"
                    />
                    <span style={{ fontSize: '11px', color: 'var(--ws-text-muted)' }}>
                      Cas pratique officiel : 3 mois de préavis
                    </span>
                  </div>

                  {/* Préavis effectué ou dispensé */}
                  <div className="socialeg-input-group">
                    <label className="socialeg-label">Le préavis a-t-il été travaillé ?</label>
                    <select 
                      className="socialeg-select" 
                      value={preavisEffectue}
                      onChange={(e) => setPreavisEffectue(e.target.value)}
                    >
                      <option value="non">Non (Indemnité compensatrice intégrale due)</option>
                      <option value="oui">Oui (Préavis exécuté en entreprise et rémunéré)</option>
                    </select>
                  </div>
                </div>

                {/* Section Congés Payés & Éléments Additionnels */}
                <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid var(--ws-stone-border)' }}>
                  <div style={{ fontSize: '15px', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Calendar size={18} />
                    <span>2. Congés payés, Présence & Éléments annexes</span>
                  </div>

                  <div className="socialeg-form-grid">
                    {/* Mois de travail effectif depuis dernier congé */}
                    <div className="socialeg-input-group">
                      <label className="socialeg-label">Mois écoulés depuis le dernier retour de congé</label>
                      <input 
                        type="number" 
                        className="socialeg-input" 
                        value={moisDepuisDernierConge}
                        onChange={(e) => setMoisDepuisDernierConge(Number(e.target.value))}
                        placeholder="Ex: 7 mois (du 01/03 au 30/09)"
                      />
                      <span style={{ fontSize: '11px', color: 'var(--ws-text-muted)' }}>
                        Ex: Retour le 01/03/2007, départ le 30/09/2007 = 7 mois
                      </span>
                    </div>

                    {/* Jours de congés acquis */}
                    <div className="socialeg-input-group">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <label className="socialeg-label">Jours de congés acquis et non pris</label>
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
                        placeholder="Ex: 16 jours"
                      />
                      <span style={{ fontSize: '11px', color: 'var(--ws-text-muted)' }}>
                        {modeCalculCongesAuto ? `${moisDepuisDernierConge} × 2,2j = ${joursCongesAcquis} jours (règle des 30 jours)` : 'Nombre de jours personnalisé'}
                      </span>
                    </div>

                    {/* Salaire de présence effective */}
                    <div className="socialeg-input-group">
                      <label className="socialeg-label">Salaire de présence effective (Dernier mois)</label>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <input 
                          type="checkbox" 
                          id="checkPresence"
                          checked={inclureSalairePresence}
                          onChange={(e) => setInclureSalairePresence(e.target.checked)}
                          style={{ width: '18px', height: '18px', accentColor: 'var(--ws-text-black)' }}
                        />
                        <label htmlFor="checkPresence" style={{ fontSize: '13px', cursor: 'pointer' }}>
                          Inclure dans le solde de tout compte
                        </label>
                      </div>
                      {inclureSalairePresence && (
                        <input 
                          type="number" 
                          className="socialeg-input" 
                          value={salairePresenceMontant}
                          onChange={(e) => setSalairePresenceMontant(Number(e.target.value))}
                          style={{ marginTop: '6px' }}
                        />
                      )}
                    </div>
                  </div>

                  {/* Ligne Optionnelle : Gratification & Licenciement Abusif */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginTop: '16px' }}>
                    {/* Option Gratification */}
                    <div style={{ background: 'var(--ws-stone-bg)', padding: '16px 20px', borderRadius: '14px', border: '1px solid var(--ws-stone-border)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Gift size={16} />
                          <span style={{ fontSize: '13.5px', fontWeight: 700 }}>Gratification de fin d'année</span>
                        </div>
                        <input 
                          type="checkbox" 
                          checked={inclureGratification}
                          onChange={(e) => setInclureGratification(e.target.checked)}
                          style={{ width: '18px', height: '18px', accentColor: 'var(--ws-text-black)' }}
                        />
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--ws-text-muted)', margin: '0 0 10px 0' }}>
                        Si prévue conventionnellement ou contractuellement et non encore versée.
                      </p>
                      {inclureGratification && (
                        <input 
                          type="number" 
                          className="socialeg-input" 
                          value={gratificationMontant}
                          onChange={(e) => setGratificationMontant(Number(e.target.value))}
                          placeholder="Montant de gratification en FCFA"
                        />
                      )}
                    </div>

                    {/* Option Licenciement Abusif */}
                    <div style={{ background: estLicenciementAbusif ? '#fef2f2' : 'var(--ws-stone-bg)', padding: '16px 20px', borderRadius: '14px', border: estLicenciementAbusif ? '1px solid #fecaca' : '1px solid var(--ws-stone-border)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <AlertTriangle size={16} color={estLicenciementAbusif ? '#b91c1c' : 'var(--ws-text-black)'} />
                          <span style={{ fontSize: '13.5px', fontWeight: 700, color: estLicenciementAbusif ? '#b91c1c' : 'inherit' }}>
                            Licenciement abusif (Dommages & Intérêts)
                          </span>
                        </div>
                        <input 
                          type="checkbox" 
                          checked={estLicenciementAbusif}
                          onChange={(e) => setEstLicenciementAbusif(e.target.checked)}
                          style={{ width: '18px', height: '18px', accentColor: '#b91c1c' }}
                        />
                      </div>
                      <p style={{ fontSize: '12px', color: estLicenciementAbusif ? '#7f1d1d' : 'var(--ws-text-muted)', margin: '0 0 10px 0' }}>
                        Plafond légal : maximum 20 mois de salaire brut (Art. 18 Loi 2015-532).
                      </p>
                      {estLicenciementAbusif && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <input 
                            type="number" 
                            className="socialeg-input" 
                            min="1" 
                            max="20"
                            value={moisPrejudiceAbusif}
                            onChange={(e) => setMoisPrejudiceAbusif(Number(e.target.value))}
                            placeholder="Nombre de mois (1 à 20)"
                            style={{ width: '140px' }}
                          />
                          <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#b91c1c' }}>
                            = {indemnitesAbusives.toLocaleString('fr-FR')} FCFA
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Box de Synthèse et Résultat du Calcul */}
                <div className="socialeg-result-box" style={{ marginTop: '28px' }}>
                  <div className="socialeg-result-header">
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ws-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        Montant Total Brut des Droits et Solde de Tout Compte
                      </div>
                      <div className="socialeg-total-amount">
                        {totalSTC.toLocaleString('fr-FR')} FCFA
                      </div>
                      {motifDepart === 'demission' && (
                        <div style={{ fontSize: '12.5px', color: '#b45309', marginTop: '4px', fontWeight: 600 }}>
                          * Démission : Pas d'indemnité de licenciement ni de préavis due par l'employeur.
                        </div>
                      )}
                      {motifDepart === 'faute_lourde' && (
                        <div style={{ fontSize: '12.5px', color: '#b91c1c', marginTop: '4px', fontWeight: 600 }}>
                          * Faute lourde : Privative d'indemnité de licenciement et de préavis.
                        </div>
                      )}
                    </div>

                    <button 
                      className="socialeg-btn-pill primary"
                      onClick={() => {
                        const newDossier = {
                          id: `DOS-2026-0${dossiersSalaries.length + 82}`,
                          nom: 'Salarié Simulation',
                          poste: statut === 'cadre' ? 'Cadre d\'entreprise' : (statut === 'employe' ? 'Agent de maîtrise / Comptable' : 'Ouvrier'),
                          statut: statut === 'cadre' ? 'Cadre' : (statut === 'employe' ? 'Agent de maîtrise' : 'Ouvrier'),
                          motif: motifDepart === 'licenciement' ? 'Licenciement pour faute sérieuse' : (motifDepart === 'rupture_conventionnelle' ? 'Rupture conventionnelle' : 'Départ'),
                          total: `${totalSTC.toLocaleString('fr-FR')} FCFA`,
                          date: "À l'instant",
                          statutBadge: 'Conforme CCIB & Loi 2015'
                        };
                        setDossiersSalaries([newDossier, ...dossiersSalaries]);
                        alert(`Dossier enregistré avec succès sous la référence ${newDossier.id} !\nMontant total : ${totalSTC.toLocaleString('fr-FR')} FCFA`);
                      }}
                    >
                      <CheckCircle2 size={15} />
                      <span>Enregistrer dans les Dossiers Salariés</span>
                    </button>
                  </div>

                  {/* DÉCOMPTE DÉTAILLÉ LÉGAL POSTE PAR POSTE */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    {/* 1. Salaire de présence */}
                    {inclureSalairePresence && (
                      <div className="socialeg-breakdown-row">
                        <div>
                          <strong>a) Salaire de présence effective</strong> (dernier mois travaillé)
                        </div>
                        <span style={{ fontWeight: 700, color: 'var(--ws-text-black)' }}>
                          {salairePresence.toLocaleString('fr-FR')} FCFA
                        </span>
                      </div>
                    )}

                    {/* 2. Indemnité de licenciement avec détail des tranches */}
                    <div className="socialeg-breakdown-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <strong>b) Indemnité légale de licenciement</strong> ({ancienneteAnnees} ans d'ancienneté selon barème officiel)
                        </div>
                        <span style={{ fontWeight: 800, color: 'var(--ws-text-black)', fontSize: '15px' }}>
                          {indemniteLicenciement.toLocaleString('fr-FR')} FCFA
                        </span>
                      </div>

                      {/* Sous-détail des tranches de calcul */}
                      {ancienneteAnnees > 0 && motifDepart !== 'demission' && motifDepart !== 'faute_lourde' && (
                        <div style={{ margin: '8px 0 4px 16px', padding: '10px 14px', background: 'rgba(255, 255, 255, 0.65)', borderRadius: '10px', fontSize: '12.5px', color: '#475569', display: 'flex', flexDirection: 'column', gap: '4px' }}>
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

                    {/* 3. Indemnité compensatrice de préavis */}
                    <div className="socialeg-breakdown-row">
                      <div>
                        <strong>c) Indemnité compensatrice de préavis</strong> ({preavisEffectue === 'non' ? `${preavisMois} mois (${salaireBase.toLocaleString('fr-FR')} × ${preavisMois})` : 'Préavis travaillé : 0 FCFA'})
                      </div>
                      <span style={{ fontWeight: 700, color: 'var(--ws-text-black)' }}>
                        {indemnitePreavis.toLocaleString('fr-FR')} FCFA
                      </span>
                    </div>

                    {/* 4. Indemnité compensatrice de congés payés */}
                    <div className="socialeg-breakdown-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <strong>d) Indemnité compensatrice de congés payés</strong> ({joursCongesAcquis} jours acquis)
                        </div>
                        <span style={{ fontWeight: 700, color: 'var(--ws-text-black)' }}>
                          {indemniteCongesPayes.toLocaleString('fr-FR')} FCFA
                        </span>
                      </div>
                      <div style={{ margin: '4px 0 0 16px', fontSize: '12px', color: '#64748b' }}>
                        Formule : Salaire journalier ({salaireBase.toLocaleString('fr-FR')} ÷ 30 = {salaireJournalier.toLocaleString('fr-FR')} F) × {joursCongesAcquis} jours = {indemniteCongesPayes.toLocaleString('fr-FR')} FCFA
                      </div>
                    </div>

                    {/* 5. Gratification */}
                    {inclureGratification && (
                      <div className="socialeg-breakdown-row">
                        <div>
                          <strong>e) Gratification annuelle</strong> (conventionnelle / contractuelle)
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
                          <strong>f) Dommages & Intérêts pour licenciement abusif</strong> ({moisPrejudiceAbusif} mois accordés par le juge)
                        </div>
                        <span style={{ fontWeight: 800, color: '#b91c1c' }}>
                          {indemnitesAbusives.toLocaleString('fr-FR')} FCFA
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Rappel des principes juridiques essentiels */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
                <div style={{ padding: '20px', borderRadius: '16px', background: '#ffffff', border: '1px solid var(--ws-stone-border)' }}>
                  <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--ws-text-black)', marginBottom: '6px' }}>
                    ⚖️ Faute Lourde
                  </div>
                  <p style={{ fontSize: '12.5px', color: 'var(--ws-text-muted)', margin: 0, lineHeight: 1.5 }}>
                    Seule la faute lourde prive le salarié de l'indemnité de licenciement et de préavis. La faute sérieuse ouvre droit à l'intégralité des indemnités.
                  </p>
                </div>

                <div style={{ padding: '20px', borderRadius: '16px', background: '#ffffff', border: '1px solid var(--ws-stone-border)' }}>
                  <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--ws-text-black)', marginBottom: '6px' }}>
                    📋 Démission
                  </div>
                  <p style={{ fontSize: '12.5px', color: 'var(--ws-text-muted)', margin: 0, lineHeight: 1.5 }}>
                    Le salarié démissionnaire ne perçoit que son salaire de présence effective, ses congés payés acquis et sa gratification au prorata.
                  </p>
                </div>

                <div style={{ padding: '20px', borderRadius: '16px', background: '#ffffff', border: '1px solid var(--ws-stone-border)' }}>
                  <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--ws-text-black)', marginBottom: '6px' }}>
                    🤝 Rupture Conventionnelle
                  </div>
                  <p style={{ fontSize: '12.5px', color: 'var(--ws-text-muted)', margin: 0, lineHeight: 1.5 }}>
                    L'indemnité négociée ne peut être inférieure au montant de l'indemnité légale de licenciement à laquelle le travailleur aurait eu droit.
                  </p>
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
                  <span>Nouveau Calcul STC</span>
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
                placeholder="Rechercher une action, un calcul..."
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
                  <span>Calculer les indemnités de licenciement & STC</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--ws-text-muted)' }}>Simulateur</span>
              </div>

              <div 
                className="socialeg-cmd-item"
                onClick={() => { chargerCasPratiqueOfficiel(); setActiveTab('stc'); setIsCmdOpen(false); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <BookOpen size={16} />
                  <span>Charger le cas pratique (Comptable 14 ans, 475 000 FCFA)</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--ws-text-muted)' }}>Exemple</span>
              </div>

              <div 
                className="socialeg-cmd-item"
                onClick={() => { setActiveTab('dossiers'); setIsCmdOpen(false); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <FolderOpen size={16} />
                  <span>Consulter l'historique des dossiers salariés</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--ws-text-muted)' }}>Dossiers</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
