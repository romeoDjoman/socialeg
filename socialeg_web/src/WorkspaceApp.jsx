import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  ChevronDown, 
  ArrowRight, 
  FileText, 
  Calculator, 
  Scale, 
  CheckCircle, 
  Briefcase, 
  ShieldCheck, 
  BookOpen, 
  Download, 
  Sparkles,
  ExternalLink,
  Layers
} from 'lucide-react';
import { useNewsStore } from './store/useNewsStore';
import { useDocumentStore } from './store/useDocumentStore';
import { useToolsStore } from './store/useToolsStore';
import './styles/doctrine-portal.css';

export default function WorkspaceApp() {
  const navigate = useNavigate();
  const [activeMegaMenu, setActiveMegaMenu] = useState(null); // 'solutions' | 'produit' | 'ressources'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('ALL'); // 'ALL' | 'CODE' | 'CNPS' | 'SIMULATEUR'

  const { news } = useNewsStore();
  const { documents } = useDocumentStore();
  const { tools } = useToolsStore();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    // Filtrage ou sélection directe
    const match = documents.find(d => 
      (d.title || d.name || '').toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (match) {
      setSelectedDoc(match);
    }
  };

  const handleSelectDoc = (doc) => {
    setSelectedDoc(doc);
    setActiveMegaMenu(null);
  };

  return (
    <div className="doctrine-portal">
      {/* 1. TOP HEADER / DOCTRINE.FR NAVIGATION BAR */}
      <header className="doctrine-header">
        <div className="doctrine-header-left">
          {/* Logo Doctrine Style */}
          <Link to="/" className="doctrine-logo">
            <div className="doctrine-logo-mark">D</div>
            <span>Socialeg</span>
          </Link>

          {/* Nav Items avec Mega-Menu */}
          <nav className="doctrine-nav">
            <div 
              className="doctrine-nav-item"
              onMouseEnter={() => setActiveMegaMenu('solutions')}
            >
              <button className={`doctrine-nav-btn ${activeMegaMenu === 'solutions' ? 'active' : ''}`}>
                <span>Solutions</span>
                <ChevronDown size={14} />
              </button>
            </div>

            <div 
              className="doctrine-nav-item"
              onMouseEnter={() => setActiveMegaMenu('produit')}
            >
              <button className={`doctrine-nav-btn ${activeMegaMenu === 'produit' ? 'active' : ''}`}>
                <span>Produit</span>
                <ChevronDown size={14} />
              </button>
            </div>

            <button 
              className="doctrine-nav-btn"
              onClick={() => {
                setSelectedDoc(null);
                setActiveMegaMenu(null);
              }}
            >
              Avis
            </button>

            <button 
              className="doctrine-nav-btn"
              onClick={() => {
                setSelectedDoc(null);
                setActiveMegaMenu(null);
              }}
            >
              Sécurité
            </button>

            <button 
              className="doctrine-nav-btn"
              onClick={() => {
                setSelectedDoc(null);
                setActiveMegaMenu(null);
              }}
            >
              Tarifs
            </button>

            <div 
              className="doctrine-nav-item"
              onMouseEnter={() => setActiveMegaMenu('ressources')}
            >
              <button className={`doctrine-nav-btn ${activeMegaMenu === 'ressources' ? 'active' : ''}`}>
                <span>Ressources</span>
                <ChevronDown size={14} />
              </button>
            </div>
          </nav>
        </div>

        {/* Côté Droit : Connexion & Bouton Essayer */}
        <div className="doctrine-header-right">
          <Link to="/login" className="doctrine-login-btn">
            Connexion
          </Link>
          <Link to="/login" className="doctrine-cta-btn">
            Essayer gratuitement
          </Link>
        </div>
      </header>

      {/* 2. MEGA-MENU INTERACTIF (IDENTIQUE À LA CAPTURE DOCTRINE) */}
      {activeMegaMenu && (
        <div 
          className="doctrine-megamenu"
          onMouseLeave={() => setActiveMegaMenu(null)}
        >
          <div className="doctrine-megamenu-grid">
            {/* Colonne 1 : PAR CAS D'USAGE */}
            <div>
              <div className="doctrine-col-heading">PAR CAS D'USAGE</div>
              <div className="doctrine-menu-list">
                <div 
                  className="doctrine-menu-link"
                  onClick={() => {
                    handleSelectDoc({
                      id: 'analyse',
                      title: 'Analyse Juridique & Textes Consolidés',
                      type: 'CODE',
                      sections: [
                        { id: '1', title: 'Article L. 12-1 — Contrat de travail', content: 'Le contrat de travail est une convention par laquelle une personne physique s’engage à mettre son activité professionnelle sous la direction et l’autorité d’une autre personne.' },
                        { id: '2', title: 'Article L. 14-2 — Période d’essai', content: 'La période d’essai et sa durée doivent être expressément stipulées par écrit lors de la conclusion du contrat.' }
                      ]
                    });
                  }}
                >
                  <div className="doctrine-menu-item-title">Analyser</div>
                  <div className="doctrine-menu-item-desc">
                    Passez au crible un contrat de travail ou lancez une analyse de conformité RH.
                  </div>
                </div>

                <div 
                  className="doctrine-menu-link"
                  onClick={() => {
                    setSelectedDoc(null);
                    setActiveMegaMenu(null);
                  }}
                >
                  <div className="doctrine-menu-item-title">Rechercher</div>
                  <div className="doctrine-menu-item-desc">
                    Accédez à toute l’information utile et décrets officiels ivoiriens depuis une porte d’entrée unique.
                  </div>
                </div>

                <div 
                  className="doctrine-menu-link"
                  onClick={() => {
                    alert("Ouverture du module de rédaction assistée...");
                    setActiveMegaMenu(null);
                  }}
                >
                  <div className="doctrine-menu-item-title">Rédiger</div>
                  <div className="doctrine-menu-item-desc">
                    Créez vos courriers de préavis, ruptures et contrats en toute conformité légale.
                  </div>
                </div>
              </div>
            </div>

            {/* Colonne 2 : PAR PRATIQUE */}
            <div>
              <div className="doctrine-col-heading">PAR PRATIQUE</div>
              <div className="doctrine-menu-list">
                <div 
                  className="doctrine-menu-link"
                  onClick={() => {
                    handleSelectDoc({
                      id: 'contentieux',
                      title: 'Gestion du Contentieux Social Ivoirien',
                      type: 'PROCÉDURE',
                      sections: [
                        { id: 'c1', title: 'Phase préliminaire : Conciliation devant l’Inspecteur du Travail', content: 'Tout différend individuel du travail doit obligatoirement être soumis préalablement à la tentative de conciliation devant l’Inspecteur du Travail et des Lois Sociales.' },
                        { id: 'c2', title: 'Saisine du Tribunal du Travail', content: 'En cas d’échec total ou partiel de la conciliation, l’Inspecteur dresse un procès-verbal de non-conciliation et le litige est porté devant le Tribunal du Travail territorialement compétent.' }
                      ]
                    });
                  }}
                >
                  <div className="doctrine-menu-item-title">Contentieux</div>
                  <div className="doctrine-menu-item-desc">
                    Déléguez l'administratif et renforcez votre stratégie devant l'inspection du travail.
                  </div>
                </div>

                <div 
                  className="doctrine-menu-link"
                  onClick={() => {
                    handleSelectDoc({
                      id: 'social',
                      title: 'Droit Social & Relations Salariées',
                      type: 'CODE',
                      sections: [
                        { id: 's1', title: 'Convention Collective Interprofessionnelle (CCIB)', content: 'Fixe les classifications professionnelles, le préavis réciproque de rupture, et le barème des indemnités de licenciement en Côte d’Ivoire.' }
                      ]
                    });
                  }}
                >
                  <div className="doctrine-menu-item-title">Social & RH</div>
                  <div className="doctrine-menu-item-desc">
                    Gagnez un coup d'avance dans vos calculs de solde de tout compte et conseils.
                  </div>
                </div>

                <div 
                  className="doctrine-menu-link"
                  onClick={() => {
                    handleSelectDoc({
                      id: 'cnps',
                      title: 'Prévoyance Sociale CNPS & Retraite',
                      type: 'CNPS',
                      sections: [
                        { id: 'p1', title: 'Barème et assiette de cotisation', content: 'Plafond mensuel de cotisation retraite fixé à 3 375 000 FCFA avec un taux global de 14% (7,7% employeur, 6,3% salarié).' }
                      ]
                    });
                  }}
                >
                  <div className="doctrine-menu-item-title">Prévoyance CNPS</div>
                  <div className="doctrine-menu-item-desc">
                    Sécurisez vos déclarations et barèmes de retraite et risques professionnels.
                  </div>
                </div>
              </div>
            </div>

            {/* Colonne 3 : PAR PROFIL */}
            <div>
              <div className="doctrine-col-heading">PAR PROFIL</div>
              <div className="doctrine-menu-list">
                <div className="doctrine-menu-link" onClick={() => setActiveMegaMenu(null)}>
                  <div className="doctrine-menu-item-title">Direction des Ressources Humaines</div>
                  <div className="doctrine-menu-item-desc">
                    Pilotez vos départs, congés et conventions sans risque prud'homal.
                  </div>
                </div>

                <div className="doctrine-menu-link" onClick={() => setActiveMegaMenu(null)}>
                  <div className="doctrine-menu-item-title">Cabinet d'Avocats & Juristes</div>
                  <div className="doctrine-menu-item-desc">
                    Gagnez du temps pour ce qui compte vraiment : la défense de vos clients.
                  </div>
                </div>

                <div className="doctrine-menu-link" onClick={() => setActiveMegaMenu(null)}>
                  <div className="doctrine-menu-item-title">Dirigeant d'entreprise & PME</div>
                  <div className="doctrine-menu-item-desc">
                    Internalisez le droit social et la paie au quotidien en toute sérénité.
                  </div>
                </div>
              </div>
            </div>

            {/* Colonne 4 : TÉMOIGNAGE ENCADRÉ (MATCHING SCREENSHOT) */}
            <div>
              <div className="doctrine-megamenu-card">
                <img 
                  src="/person_rh.jpg" 
                  alt="Témoignage professionnel" 
                  className="doctrine-avatar-banner" 
                />
                <div className="doctrine-card-title">Nouveau témoignage</div>
                <div className="doctrine-card-quote">
                  « Socialeg nous fait gagner un temps précieux dans la vérification des indemnités de rupture et l’application de la convention collective ivoirienne. »
                </div>
                <div style={{ marginTop: '12px', fontSize: '11px', color: '#6b7280', fontWeight: 600 }}>
                  — Cabinet Conseil RH, Abidjan Plateau
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. CORPS DE LA PAGE (MODE LECTURE DE DOCUMENT OU ACCUEIL PORTAIL BLANC) */}
      <main style={{ flex: 1, backgroundColor: '#ffffff' }}>
        {selectedDoc ? (
          /* VUE LECTURE DE TEXTE DE LOI / DOCUMENT (DOCTRINE CLEAN READER) */
          <div className="doctrine-doc-viewer">
            <div style={{ marginBottom: '24px' }}>
              <button 
                onClick={() => setSelectedDoc(null)}
                style={{
                  border: 'none',
                  background: '#f3f4f6',
                  color: '#111827',
                  padding: '8px 16px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                ← Retour à la recherche
              </button>
            </div>

            <div className="doctrine-doc-header">
              <span className="doctrine-doc-tag">RÉPUBLIQUE DE CÔTE D'IVOIRE</span>
              <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#111827', marginBottom: '12px' }}>
                {selectedDoc.title || selectedDoc.name}
              </h1>
              <p style={{ fontSize: '15px', color: '#6b7280', margin: 0 }}>
                Texte officiel vérifié et consolidé • Journal Officiel de Côte d'Ivoire
              </p>
            </div>

            {/* Articles du document */}
            <div>
              {(selectedDoc.sections || [
                { id: '1', title: 'Article 1 — Champ d’application', content: 'Le présent Code est applicable à tous les travailleurs et employeurs exerçant leur activité sur le territoire de la République de Côte d’Ivoire.' },
                { id: '2', title: 'Article 2 — Liberté du travail', content: 'Le travail forcé ou obligatoire est interdit de façon absolue. Le terme "travail forcé ou obligatoire" désigne tout travail ou service exigé d’un individu sous la menace d’une peine quelconque.' }
              ]).map((sec) => (
                <div key={sec.id} className="doctrine-article-card">
                  <div className="doctrine-article-num">{sec.title}</div>
                  <div className="doctrine-article-body">{sec.content}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* VUE CENTRALE PORTAIL BLANC (DOCTRINE & FRANCE TRAVAIL) */
          <div className="doctrine-hero-section">
            {/* Section Titre Contentieux & Sous-titre */}
            <div className="doctrine-hero-grid">
              <div>
                <div className="doctrine-hero-pill">Droit Social & Contentieux</div>
                <h1 className="doctrine-hero-h1">
                  Gardez votre énergie pour la stratégie sociale. Pas pour les tâches ingrates.
                </h1>
              </div>

              <div>
                <p className="doctrine-hero-desc">
                  Socialeg vous assiste à chaque étape : de la vérification des barèmes et conventions collectives ivoiriennes jusqu’au calcul immédiat des indemnités de rupture.
                </p>
                <button 
                  onClick={() => {
                    handleSelectDoc({
                      id: 'code-travail',
                      title: 'Code du Travail Ivoirien (Loi n° 2015-532)',
                      type: 'CODE'
                    });
                  }}
                  className="doctrine-demo-btn"
                >
                  Consulter le Code du Travail
                </button>
              </div>
            </div>

            {/* FRANCE TRAVAIL MOTEUR DE RECHERCHE CENTRAL INTELLIGENT */}
            <div style={{ maxWidth: '880px', margin: '0 auto 60px auto' }}>
              <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#059669', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Moteur de Recherche Juridique & Emploi
                </span>
              </div>

              <form onSubmit={handleSearchSubmit} className="ft-search-container">
                <Search size={22} color="#9ca3af" style={{ marginLeft: '12px' }} />
                <input 
                  type="text"
                  className="ft-search-input"
                  placeholder="Rechercher un article de loi, un préavis, le SMIG, un décret CNPS..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="ft-search-button">
                  Rechercher
                </button>
              </form>

              {/* Raccourcis de recherche rapide */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '12.5px', color: '#6b7280' }}>Suggestions :</span>
                {['SMIG 75 000 F', 'Indemnité de licenciement', 'Plafond CNPS', 'Heures supplémentaires', 'Période d\'essai'].map((tag, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSearchQuery(tag);
                      handleSelectDoc({
                        id: `tag-${i}`,
                        title: `Résultats pour « ${tag} »`,
                        sections: [
                          { id: 'r1', title: `Réglementation officielle : ${tag}`, content: `Textes applicables en Côte d'Ivoire concernant ${tag}. En vigueur selon les décrets d'application consolidés.` }
                        ]
                      });
                    }}
                    style={{
                      border: '1px solid #e5e7eb',
                      background: '#f9fafb',
                      borderRadius: '9999px',
                      padding: '4px 12px',
                      fontSize: '12px',
                      color: '#374151',
                      cursor: 'pointer'
                    }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* LOGOS / PARTENAIRES CLIENTS (DOCTRINE SCREENSHOT STYLE) */}
            <div className="doctrine-logos-section">
              <div className="doctrine-logos-title">
                Utilisé chaque jour par les directions RH et cabinets juridiques en Côte d'Ivoire
              </div>
              <div className="doctrine-logos-grid">
                <div className="doctrine-logo-card">DIRECTION RH</div>
                <div className="doctrine-logo-card">CABINETS D'AVOCATS</div>
                <div className="doctrine-logo-card">EXPERTISE COMPTABLE</div>
                <div className="doctrine-logo-card">ENTREPRISES BTP</div>
                <div className="doctrine-logo-card">SOCIÉTÉS AGRO-INDUSTRIELLES</div>
                <div className="doctrine-logo-card">PME & COMMERCE</div>
              </div>
            </div>

            {/* RÉSULTATS CONCRETS / METRICS SECTION (EXACT DOCTRINE SCREENSHOT) */}
            <div className="doctrine-metrics-section">
              <h2 className="doctrine-metrics-title">
                Ils observent des résultats <em>concrets</em>
              </h2>

              <div className="doctrine-metrics-grid">
                <div className="doctrine-metric-card">
                  <div className="doctrine-metric-value">3h</div>
                  <div className="doctrine-metric-desc">
                    gagnées par semaine sur la rédaction de courriers et l'audit de conformité des dossiers salariés.
                  </div>
                </div>

                <div className="doctrine-metric-card">
                  <div className="doctrine-metric-value">10 secondes</div>
                  <div className="doctrine-metric-desc">
                    pour obtenir le calcul certifié d’une indemnité de licenciement conforme au barème CCIB.
                  </div>
                </div>

                <div className="doctrine-metric-card">
                  <div className="doctrine-metric-value">100%</div>
                  <div className="doctrine-metric-desc">
                    des textes officiels du droit du travail et de prévoyance ivoiriens indexés et mis à jour.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER BLANC ÉPURÉ */}
      <footer style={{ borderTop: '1px solid #e5e7eb', backgroundColor: '#ffffff', padding: '36px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', fontSize: '13px', color: '#6b7280' }}>
        <div>
          © {new Date().getFullYear()} Socialeg CI • Portail d'Intelligence Juridique & Sociale
        </div>
        <div style={{ display: 'flex', gap: '24px' }}>
          <a href="#terms" style={{ color: '#6b7280', textDecoration: 'none' }}>Mentions légales</a>
          <a href="#privacy" style={{ color: '#6b7280', textDecoration: 'none' }}>Confidentialité</a>
          <Link to="/" style={{ color: '#059669', textDecoration: 'none', fontWeight: 600 }}>Page d'accueil</Link>
        </div>
      </footer>
    </div>
  );
}
