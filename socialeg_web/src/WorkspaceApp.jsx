import React, { useState, useEffect } from 'react';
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
  Command
} from 'lucide-react';
import './styles/socialeg-desktop.css';

export default function WorkspaceApp() {
  // Navigation active : 'stc' (Calculateur STC) | 'cdd' (Audit CDD) | 'cnps' (Barèmes CNPS) | 'conventions' (CCIB & Secteurs) | 'dossiers' (Fiches Salariés) | 'contrats' (Générateur)
  const [activeTab, setActiveTab] = useState('stc');
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [cmdSearch, setCmdSearch] = useState('');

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

  // Fiches salariés récentes (Gestion d'entreprise)
  const dossiersSalaries = [
    { id: 'DOS-2026-081', nom: 'Kouassi Yao', poste: 'Directeur des Opérations', statut: 'Cadre', motif: 'Rupture conventionnelle', total: '4 820 000 FCFA', date: 'Hier', statutBadge: 'Conforme CCIB' },
    { id: 'DOS-2026-079', nom: 'Mireille Bamba', poste: 'Comptable Senior', statut: 'Agent de maîtrise', motif: 'Licenciement économique', total: '2 150 000 FCFA', date: 'Il y a 3 jours', statutBadge: 'Audité' },
    { id: 'DOS-2026-074', nom: 'Amadou Koné', poste: 'Technicien BTP', statut: 'Ouvrier', motif: 'Départ à la retraite', total: '3 375 000 FCFA', date: '12 Octobre', statutBadge: 'Attestation prête' }
  ];

  return (
    <div className="socialeg-desktop-app">
      {/* 1. SIDEBAR DESKTOP PROFESSIONNELLE (STYLE LINEAR / SLACK / FIGMA) */}
      <aside className="socialeg-desktop-sidebar">
        <div>
          {/* Brand header */}
          <div className="socialeg-app-brand">
            <Link to="/" className="socialeg-brand-title">
              <Scale size={18} color="#059669" />
              <span>Socialeg Desktop</span>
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

          {/* GROUPE 1 : SUITE D'OUTILS ET CALCULS RH */}
          <div className="socialeg-sidebar-group">
            <div className="socialeg-group-title">Outils & Simulateurs RH</div>
            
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
          </div>

          {/* GROUPE 2 : GESTION DES DOSSIERS DE L'ENTREPRISE */}
          <div className="socialeg-sidebar-group">
            <div className="socialeg-group-title">Espace Entreprise</div>
            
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

          <div style={{ marginTop: '10px', padding: '0 8px' }}>
            <Link 
              to="/" 
              style={{ fontSize: '12px', color: '#64748b', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <span>Voir la page vitrine Socialeg</span>
              <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>
      </aside>

      {/* 2. ESPACE DE TRAVAIL PRINCIPAL (MAIN VIEWPORT) */}
      <main className="socialeg-main-viewport">
        {/* Barre d'en-tête du logiciel */}
        <header className="socialeg-app-topbar">
          <div className="socialeg-breadcrumbs">
            <span>Socialeg Suite</span>
            <span>/</span>
            <span className="socialeg-breadcrumb-active">
              {activeTab === 'stc' && 'Simulateur Officiel de Solde de Tout Compte (CCIB Côte d\'Ivoire)'}
              {activeTab === 'cdd' && 'Audit de Risque de Requalification des Contrats CDD'}
              {activeTab === 'cnps' && 'Vérificateur d\'Assiette et Plafonds CNPS'}
              {activeTab === 'dossiers' && 'Dossiers Salariés & Historique des Calculs Certifiés'}
              {activeTab === 'contrats' && 'Générateur d\'Attestations et Courriers de Licenciement'}
              {activeTab === 'conventions' && 'Répertoire des 14 Conventions Collectives Ivoiriennes'}
            </span>
          </div>

          <div className="socialeg-topbar-actions">
            <button 
              className="socialeg-action-btn"
              onClick={() => {
                alert("Exportation du dossier au format PDF certifié conforme au droit ivoirien...");
              }}
            >
              <Download size={14} />
              <span>Exporter Rapport PDF</span>
            </button>
            <button 
              className="socialeg-action-btn primary"
              onClick={() => setActiveTab('stc')}
            >
              <Plus size={14} />
              <span>Nouveau Calcul</span>
            </button>
          </div>
        </header>

        {/* CONTENU SELON LE MODULE SÉLECTIONNÉ */}
        <div className="socialeg-content-scroll">
          {activeTab === 'stc' && (
            <div>
              {/* Carte Formulaire Paramètres Salarié */}
              <div className="socialeg-sim-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <div>
                    <h2 style={{ fontSize: '18px', fontWeight: 800, margin: 0 }}>Paramètres de rupture du contrat</h2>
                    <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0 0' }}>Calcul automatique conforme à la Convention Collective Interprofessionnelle (CCIB) et à la Loi n° 2015-532.</p>
                  </div>
                  <span style={{ fontSize: '11px', fontWeight: 700, background: '#f1f5f9', color: '#334155', padding: '4px 10px', borderRadius: '6px' }}>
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
                      <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                        Montant Total Brut Estimé du Solde de Tout Compte
                      </div>
                      <div className="socialeg-total-amount">
                        {totalSTC.toLocaleString('fr-FR')} FCFA
                      </div>
                    </div>
                    <button 
                      className="socialeg-action-btn primary"
                      onClick={() => alert(`Dossier enregistré dans votre base entreprise ! Montant : ${totalSTC.toLocaleString('fr-FR')} FCFA`)}
                    >
                      <CheckCircle2 size={15} />
                      <span>Enregistrer dans les Dossiers Salariés</span>
                    </button>
                  </div>

                  <div className="socialeg-breakdown-row">
                    <span>1. Indemnité de Licenciement ({ancienneteAnnees <= 5 ? '30%' : '35%'} du salaire selon ancienneté CCIB)</span>
                    <span style={{ fontWeight: 700, color: '#0f172a' }}>{indemniteLicenciement.toLocaleString('fr-FR')} FCFA</span>
                  </div>

                  <div className="socialeg-breakdown-row">
                    <span>2. Indemnité compensatrice de préavis ({statut === 'cadre' ? '3 mois' : '1 à 2 mois'})</span>
                    <span style={{ fontWeight: 700, color: '#0f172a' }}>{indemnitePreavis.toLocaleString('fr-FR')} FCFA</span>
                  </div>

                  <div className="socialeg-breakdown-row">
                    <span>3. Indemnité compensatrice de congés payés non pris (provision)</span>
                    <span style={{ fontWeight: 700, color: '#0f172a' }}>{congesPayes.toLocaleString('fr-FR')} FCFA</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MODULE : DOSSIERS RÉCENTS & SALARIÉS */}
          {(activeTab === 'dossiers' || activeTab === 'stc') && (
            <div style={{ marginTop: '36px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 800, margin: 0 }}>Dossiers et simulations récentes de l'entreprise</h3>
                <span style={{ fontSize: '13px', color: '#64748b' }}>Exportable en Excel et bordereau RH</span>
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
                        <td style={{ fontWeight: 700, color: '#0f172a' }}>{d.id}</td>
                        <td style={{ fontWeight: 600 }}>{d.nom}</td>
                        <td>{d.poste} ({d.statut})</td>
                        <td>{d.motif}</td>
                        <td style={{ fontWeight: 800, color: '#0f172a' }}>{d.total}</td>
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

          {/* MODULE : AUDIT CDD & REQUALIFICATION */}
          {activeTab === 'cdd' && (
            <div className="socialeg-sim-card">
              <h2 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '8px' }}>Audit de Risque de Requalification des Contrats CDD</h2>
              <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '24px' }}>
                En Côte d'Ivoire, l'article 15.4 du Code du travail interdit le renouvellement d'un CDD au-delà de 2 ans sous peine de requalification immédiate en CDI avec dommages et intérêts.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
                <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#b91c1c', fontWeight: 700, marginBottom: '8px' }}>
                    <AlertTriangle size={18} />
                    <span>Alerte Rupture Abusive</span>
                  </div>
                  <p style={{ fontSize: '13px', color: '#7f1d1d', margin: 0, lineHeight: 1.5 }}>
                    Si vous mettez fin à un CDD avant son terme sans faute lourde, vous devez verser l'intégralité des rémunérations restant dues jusqu'au terme prévu.
                  </p>
                </div>

                <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#15803d', fontWeight: 700, marginBottom: '8px' }}>
                    <CheckCircle2 size={18} />
                    <span>Formalisme Obligatoire</span>
                  </div>
                  <p style={{ fontSize: '13px', color: '#14532d', margin: 0, lineHeight: 1.5 }}>
                    Tout CDD doit impérativement faire l'objet d'un écrit mentionnant expressément la date d'échéance ou la clause de fin d'ouvrage.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* MODULE : BARÈMES CNPS RETRAITE */}
          {activeTab === 'cnps' && (
            <div className="socialeg-sim-card">
              <h2 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '8px' }}>Barèmes Officiels de Prévoyance Sociale (CNPS Côte d'Ivoire)</h2>
              <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '24px' }}>
                Assiettes et plafonds de cotisation en vigueur pour la déclaration mensuelle ou trimestrielle de vos salariés.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', background: '#f8fafc' }}>
                  <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Régime Retraite</div>
                  <div style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: '8px 0' }}>14%</div>
                  <div style={{ fontSize: '12px', color: '#475569' }}>Employeur : 7,7% • Salarié : 6,3%</div>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#059669', marginTop: '10px' }}>Plafond : 3 375 000 FCFA/mois</div>
                </div>

                <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', background: '#f8fafc' }}>
                  <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Prestations Familiales</div>
                  <div style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: '8px 0' }}>5,75%</div>
                  <div style={{ fontSize: '12px', color: '#475569' }}>À la charge exclusive de l'employeur</div>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#059669', marginTop: '10px' }}>Plafond : 70 000 FCFA/mois</div>
                </div>

                <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', background: '#f8fafc' }}>
                  <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Accidents du Travail</div>
                  <div style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: '8px 0' }}>2% à 5%</div>
                  <div style={{ fontSize: '12px', color: '#475569' }}>Selon le niveau de risque de l'activité</div>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#059669', marginTop: '10px' }}>Plafond : 70 000 FCFA/mois</div>
                </div>
              </div>
            </div>
          )}

          {/* MODULE : 14 CONVENTIONS COLLECTIVES */}
          {activeTab === 'conventions' && (
            <div className="socialeg-sim-card">
              <h2 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '8px' }}>Les 14 Conventions Collectives Ivoiriennes Indexées</h2>
              <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '24px' }}>
                Intégration complète des grilles salariales, primes d'ancienneté et conditions sectorielles.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                {[
                  { nom: 'Bâtiment et Travaux Publics (BTP)', code: 'BTP-CI', articles: '58 articles', badge: 'Grille Salaires' },
                  { nom: 'Banques et Établissements Financiers', code: 'BANQUE-CI', articles: '72 articles', badge: 'Primes & Avantages' },
                  { nom: 'Commerce et Distribution', code: 'COMMERCE-CI', articles: '64 articles', badge: 'Heures sup' },
                  { nom: 'Industries Mécaniques et Métallurgie', code: 'METALLURGIE-CI', articles: '51 articles', badge: 'Classifications' },
                  { nom: 'Télécommunications et NTIC', code: 'TELECOM-CI', articles: '45 articles', badge: 'Télétravail' },
                  { nom: 'Transport Terrestre et Logistique', code: 'TRANSPORT-CI', articles: '60 articles', badge: 'Indemnités Route' }
                ].map((c, i) => (
                  <div key={i} style={{ padding: '16px 20px', border: '1px solid #e2e8f0', borderRadius: '10px', background: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{c.nom}</div>
                      <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>{c.code} • {c.articles}</div>
                    </div>
                    <span style={{ fontSize: '11px', fontWeight: 700, background: '#e2e8f0', color: '#334155', padding: '3px 8px', borderRadius: '6px' }}>
                      {c.badge}
                    </span>
                  </div>
                ))}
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
              <Search size={18} color="#64748b" />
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
                <span style={{ fontSize: '11px', color: '#64748b' }}>Simulateur RH</span>
              </div>

              <div 
                className="socialeg-cmd-item"
                onClick={() => { setActiveTab('cdd'); setIsCmdOpen(false); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <AlertTriangle size={16} />
                  <span>Auditer un contrat CDD (Limite 2 ans)</span>
                </div>
                <span style={{ fontSize: '11px', color: '#64748b' }}>Conformité</span>
              </div>

              <div 
                className="socialeg-cmd-item"
                onClick={() => { setActiveTab('cnps'); setIsCmdOpen(false); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <ShieldCheck size={16} />
                  <span>Consulter le plafond CNPS Retraite (3 375 000 FCFA)</span>
                </div>
                <span style={{ fontSize: '11px', color: '#64748b' }}>Prévoyance</span>
              </div>

              <div 
                className="socialeg-cmd-item"
                onClick={() => { setActiveTab('conventions'); setIsCmdOpen(false); }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Building size={16} />
                  <span>Explorer les conventions BTP, Banques, Commerce</span>
                </div>
                <span style={{ fontSize: '11px', color: '#64748b' }}>Conventions</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
