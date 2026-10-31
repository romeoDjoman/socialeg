import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  ChevronDown,
  X,
  Search,
  Lock,
  ArrowRight,
  Download,
  BookOpen,
  Scale,
  Newspaper,
  FileText,
  FileCheck,
  Check,
  ExternalLink,
  SlidersHorizontal,
  Bookmark,
  Share2,
  Calendar,
  Building2,
  UserCheck,
  Zap,
  Info
} from 'lucide-react';

/* -------------------------------------------------------------------------
   CONFIGURATIONS DES FILTRES MOBBIN PAR ONGLET
   ------------------------------------------------------------------------- */
export const SECTION_FILTER_CONFIGS = {
  news: {
    title: "Actualité",
    badgeLabel: "Actualités",
    counterLabel: "actualités juridiques",
    primaryFilters: [
      {
        id: 'category',
        label: 'Catégories',
        options: [
          { id: 'LÉGISLATION', label: 'Législation & Décrets', desc: 'Lois votées par l\'Assemblée et décrets pris en Conseil des ministres.' },
          { id: 'ÉCONOMIE & SOCIAL', label: 'Économie & Social', desc: 'Réformes CNPS, cotisations sociales et dialogue paritaire.' },
          { id: 'JURISPRUDENCE', label: 'Jurisprudence', desc: 'Arrêts de la Cour d\'Appel d\'Abidjan et Cour Suprême / CCJA.' },
          { id: 'SALAIRES & SMIG', label: 'Salaires & SMIG', desc: 'Revalorisation du SMIG à 75 000 FCFA et grilles conventionnelles.' },
          { id: 'CONDITIONS TRAVAIL', label: 'Santé & Conditions de travail', desc: 'Médecine du travail, sécurité et accidents de service.' }
        ]
      },
      {
        id: 'source',
        label: 'Sources',
        options: [
          { id: 'MEPS', label: 'Ministère de l\'Emploi (MEPS)', desc: 'Textes et circulaires du ministère de tutelle.' },
          { id: 'CNPS', label: 'Caisse Nationale de Prévoyance (CNPS)', desc: 'Portail e-CNPS et décisions de la commission de sécurité sociale.' },
          { id: 'JUSTICE', label: 'Cour d\'Appel d\'Abidjan', desc: 'Chambres sociales et tribunaux du travail.' },
          { id: 'CGECI', label: 'CGECI & Patronat', desc: 'Accords et recommandations des employeurs de Côte d\'Ivoire.' }
        ]
      },
      {
        id: 'period',
        label: 'Période',
        options: [
          { id: 'month', label: 'Ce mois-ci', desc: 'Actualités récentes publiées en Octobre 2026.' },
          { id: 'quarter', label: '3 derniers mois', desc: 'Veille consolidée du trimestre en cours.' },
          { id: 'year', label: 'Année 2026', desc: 'Toutes les réformes et arrêtés de l\'année 2026.' }
        ]
      }
    ]
  },
  resources: {
    title: "Textes officiels",
    badgeLabel: "Textes",
    counterLabel: "textes officiels",
    primaryFilters: [
      {
        id: 'type',
        label: 'Type de texte',
        options: [
          { id: 'Loi Fondamentale', label: 'Lois Fondamentales', desc: 'Code du Travail 2015-532, Code de Prévoyance Sociale.' },
          { id: 'Convention Cadre', label: 'Conventions Collectives', desc: 'CCIB 1977, Conventions sectorielles banques, BTP, commerce.' },
          { id: 'Décret d\'application', label: 'Décrets d\'application', desc: 'Décrets 96-200 sur le préavis, 96-201 sur le licenciement économique.' },
          { id: 'Arrêté ministériel', label: 'Arrêtés ministériels', desc: 'Arrêtés d\'extension et barèmes de salaires catégoriels.' }
        ]
      },
      {
        id: 'theme',
        label: 'Thématiques',
        options: [
          { id: 'Travail & Emploi', label: 'Travail & Contrats', desc: 'Relations individuelles, CDD, CDI, formation et embauche.' },
          { id: 'Rupture & Préavis', label: 'Ruptures & Contentieux', desc: 'Licenciements, indemnités conventionnelles et article 18.' },
          { id: 'Sécurité Sociale', label: 'Prévoyance & Retraite', desc: 'Plafonds de cotisations, pensions de vieillesse et maternité.' },
          { id: 'Conventions', label: 'Grilles & Classifications', desc: 'Catégories socioprofessionnelles et salaires minima.' }
        ]
      },
      {
        id: 'status',
        label: 'Statut',
        options: [
          { id: 'En vigueur', label: 'En vigueur (Consolidé)', desc: 'Textes pleinement applicables devant les tribunaux ivoiriens.' },
          { id: 'Réforme en cours', label: 'Projets & Réformes', desc: 'Textes en cours d\'examen ou de révision paritaire.' }
        ]
      }
    ]
  },
  analyses: {
    title: "Décryptages",
    badgeLabel: "Analyses",
    counterLabel: "décryptages doctrinaux",
    primaryFilters: [
      {
        id: 'tag',
        label: 'Domaines d\'audit',
        options: [
          { id: 'Audit Social', label: 'Audit Social & STC', desc: 'Contrôle des 4 piliers d\'un solde de tout compte conforme.' },
          { id: 'Procédure RH', label: 'Procédures RH & Discipline', desc: 'Ruptures conventionnelles, fautes lourdes et notifications.' },
          { id: 'Contrats de travail', label: 'Contrats & Clauses', desc: 'Non-concurrence, CDD d\'usage et requalifications judiciaires.' },
          { id: 'Contentieux', label: 'Contentieux & Dommages', desc: 'Plafond légal des 20 mois et jurisprudence sociale d\'Abidjan.' }
        ]
      },
      {
        id: 'author',
        label: 'Auteurs & Experts',
        options: [
          { id: 'avocat', label: 'Avocats au Barreau de CI', desc: 'Doctrines rédigées par des maîtres inscrits au barreau.' },
          { id: 'consultant', label: 'Consultants Seniors RH', desc: 'Guides pratiques issus d\'expériences de terrain en entreprise.' },
          { id: 'magistrat', label: 'Magistrats & Juristes', desc: 'Analyses jurisprudentielles et arrêts de principe.' }
        ]
      },
      {
        id: 'readTime',
        label: 'Temps de lecture',
        options: [
          { id: 'short', label: 'Moins de 5 min', desc: 'Points clés et fiches mémo rapides.' },
          { id: 'medium', label: '5 à 10 min', desc: 'Articles de fond avec études de cas concrètes.' },
          { id: 'long', label: 'Plus de 10 min', desc: 'Dossiers complets et revues approfondies.' }
        ]
      }
    ]
  },
  guides: {
    title: "Modèles",
    badgeLabel: "Modèles",
    counterLabel: "modèles & actes certifiés",
    primaryFilters: [
      {
        id: 'type',
        label: 'Type d\'acte',
        options: [
          { id: 'MODÈLES & CONTRATS', label: 'Modèles & Contrats types', desc: 'Contrats CDI Cadres, CDD à terme précis et avenants.' },
          { id: 'LETTRES & NOTIFICATIONS', label: 'Lettres & Notifications', desc: 'Lettres de licenciement, convocations et avertissements formels.' },
          { id: 'FICHE D\'EXPERT', label: 'Fiches pratiques & Barèmes', desc: 'Guides de calcul d\'ancienneté et congés payés.' },
          { id: 'PROTOCOLES', label: 'Protocoles transactionnels', desc: 'Accords mettant fin à l\'amiable au litige sans contentieux.' }
        ]
      },
      {
        id: 'format',
        label: 'Format de fichier',
        options: [
          { id: 'DOCX & PDF', label: 'Pack Word & PDF', desc: 'Fichiers entièrement modifiables et versions imprimables prêtes.' },
          { id: 'DOCX', label: 'Word (.docx)', desc: 'Document Microsoft Word avec champs à compléter.' },
          { id: 'Guide PDF', label: 'Guide PDF certifié', desc: 'Document officiel prêt pour archivage et signature.' }
        ]
      },
      {
        id: 'risk',
        label: 'Niveau de sécurité',
        options: [
          { id: 'safe', label: 'Standard & Conforme', desc: 'Conforme au Code du travail sans risque juridique particulier.' },
          { id: 'sensitive', label: 'Procédure sensible', desc: 'Nécessite le strict respect des délais légaux de notification.' }
        ]
      }
    ]
  }
};

/* -------------------------------------------------------------------------
   COMPOSANT PRINCIPAL : MobbinSectionView
   ------------------------------------------------------------------------- */
export default function MobbinSectionView({
  section = 'news',
  domain = 'travail',
  setDomain,
  items = [],
  onOpenReader,
  onOpenItem,
  onOpenFilter,
  flashNews
}) {
  const config = SECTION_FILTER_CONFIGS[section] || SECTION_FILTER_CONFIGS.news;

  // États des filtres actifs
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [dropdownSearch, setDropdownSearch] = useState('');
  const [hoveredOption, setHoveredOption] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState({});
  const [sortOrder, setSortOrder] = useState('popular');
  const [isSortOpen, setIsSortOpen] = useState(false);

  // État du modal de détail d'un item (News, Analyse, Modèle)
  const [modalItem, setModalItem] = useState(null);

  const dropdownRef = useRef(null);

  // Fermeture des popovers au clic extérieur
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveDropdown(null);
        setHoveredOption(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Gestion de la sélection d'un filtre
  const handleToggleOption = (filterId, optionId) => {
    setSelectedFilters((prev) => {
      const next = { ...prev };
      if (next[filterId] === optionId) {
        delete next[filterId];
      } else {
        next[filterId] = optionId;
      }
      return next;
    });
    setActiveDropdown(null);
    setHoveredOption(null);
  };

  const handleClearFilter = (filterId) => {
    setSelectedFilters((prev) => {
      const next = { ...prev };
      delete next[filterId];
      return next;
    });
  };

  // Filtrage des éléments selon les critères sélectionnés
  const filteredItems = useMemo(() => {
    let result = [...items];

    // Filtre de domaine (Travail / Prévoyance)
    if (domain === 'prevoyance') {
      result = result.filter((item) => {
        const text = `${item.title} ${item.category || ''} ${item.desc || ''} ${item.source || ''}`.toLowerCase();
        return text.includes('cnps') || text.includes('prévoyance') || text.includes('sociale') || text.includes('retraite');
      });
    }

    // Filtres secondaires
    Object.entries(selectedFilters).forEach(([filterId, value]) => {
      if (!value) return;
      result = result.filter((item) => {
        if (filterId === 'category' || filterId === 'theme') {
          return item.category?.toLowerCase().includes(value.toLowerCase()) ||
                 item.type?.toLowerCase().includes(value.toLowerCase());
        }
        if (filterId === 'type') {
          return item.type?.toLowerCase().includes(value.toLowerCase());
        }
        if (filterId === 'source') {
          return item.source?.toLowerCase().includes(value.toLowerCase());
        }
        if (filterId === 'tag') {
          return item.tag?.toLowerCase().includes(value.toLowerCase());
        }
        if (filterId === 'format') {
          return item.format?.toLowerCase().includes(value.toLowerCase());
        }
        if (filterId === 'status') {
          return item.status?.toLowerCase().includes(value.toLowerCase());
        }
        return true;
      });
    });

    // Tri
    if (sortOrder === 'alpha') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortOrder === 'recent') {
      result.sort((a, b) => (b.id || 0) - (a.id || 0));
    }

    return result;
  }, [items, domain, selectedFilters, sortOrder]);

  // Flash info actuel
  const currentFlash = flashNews || {
    title: "Revalorisation du SMIG à 75 000 FCFA & révision de la grille conventionnelle",
    actionTab: "news"
  };

  return (
    <div className="mb-section-view">
      {/* ---------------------------------------------------------------------
          1. BARRE DE FILTRES STYLE MOBBIN (IDENTIQUE À LA VIDÉO)
          --------------------------------------------------------------------- */}
      <div className="mb-filterbar mb-section-filterbar" ref={dropdownRef}>
        <div className="mb-filterbar-left">
          {/* Sélecteur de domaine Travail | Prévoyance */}
          <div className="mb-segmented-pill" role="tablist" aria-label="Domaine juridique">
            {[{ id: 'travail', label: 'Travail' }, { id: 'prevoyance', label: 'Prévoyance' }].map((d) => (
              <button
                key={d.id}
                className={`mb-segmented-btn ${domain === d.id ? 'is-active' : ''}`}
                onClick={() => setDomain && setDomain(d.id)}
              >
                {d.label}
              </button>
            ))}
          </div>

          <div className="mb-filterbar-divider" />

          {/* Menus déroulants de filtrage Mobbin (Categories ⌵, Screens ⌵, UI Elements ⌵...) */}
          <div className="mb-filter-dropdowns-row">
            {config.primaryFilters.map((f) => {
              const isOpen = activeDropdown === f.id;
              const hasActiveVal = !!selectedFilters[f.id];

              return (
                <div key={f.id} className="mb-dropdown-anchor">
                  <button
                    className={`mb-filter-chip-btn ${hasActiveVal ? 'is-selected' : ''} ${isOpen ? 'is-open' : ''}`}
                    onClick={() => {
                      setActiveDropdown(isOpen ? null : f.id);
                      setDropdownSearch('');
                      setHoveredOption(null);
                    }}
                  >
                    <span>{f.label}</span>
                    <ChevronDown size={14} className={`mb-chip-chevron ${isOpen ? 'is-rotated' : ''}`} />
                  </button>

                  {/* Popover flottant de sélection (style Mobbin avec recherche et preview) */}
                  {isOpen && (
                    <div className="mb-dropdown-popover">
                      <div className="mb-dropdown-search-wrap">
                        <Search size={14} className="mb-dropdown-search-icon" />
                        <input
                          type="text"
                          className="mb-dropdown-search-input"
                          placeholder={`Rechercher ${f.label.toLowerCase()}...`}
                          value={dropdownSearch}
                          onChange={(e) => setDropdownSearch(e.target.value)}
                          autoFocus
                        />
                      </div>

                      <div className="mb-dropdown-options-list">
                        {f.options
                          .filter((opt) => opt.label.toLowerCase().includes(dropdownSearch.toLowerCase()))
                          .map((opt) => {
                            const isChecked = selectedFilters[f.id] === opt.id;

                            return (
                              <div
                                key={opt.id}
                                className={`mb-dropdown-option-row ${isChecked ? 'is-checked' : ''}`}
                                onClick={() => handleToggleOption(f.id, opt.id)}
                                onMouseEnter={() => setHoveredOption(opt)}
                              >
                                <div className={`mb-dropdown-checkbox ${isChecked ? 'is-checked' : ''}`}>
                                  {isChecked && <Check size={12} strokeWidth={3} />}
                                </div>
                                <span className="mb-dropdown-option-label">{opt.label}</span>
                              </div>
                            );
                          })}
                      </div>

                      {/* Tooltip flottant d'explication au survol (frame_004 & frame_008 de la vidéo) */}
                      {hoveredOption && (
                        <div className="mb-dropdown-preview-tooltip">
                          <div className="mb-tooltip-title">{hoveredOption.label}</div>
                          <div className="mb-tooltip-desc">{hoveredOption.desc}</div>
                          <div className="mb-tooltip-preview-box">
                            <span className="mb-tooltip-badge">Côte d'Ivoire • {config.badgeLabel}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Chips de filtres actifs amovibles [ Nom du filtre ✕ ] (comme dans la vidéo) */}
            {Object.entries(selectedFilters).map(([fId, val]) => {
              const filterDef = config.primaryFilters.find((f) => f.id === fId);
              const optDef = filterDef?.options.find((o) => o.id === val);
              const label = optDef?.label || val;

              return (
                <div key={fId} className="mb-active-filter-chip">
                  <span>{label}</span>
                  <button
                    className="mb-active-filter-close"
                    onClick={() => handleClearFilter(fId)}
                    aria-label={`Supprimer le filtre ${label}`}
                  >
                    <X size={12} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Partie droite de la barre : Compteur et Tri */}
        <div className="mb-filterbar-right">
          <div className="mb-items-counter">
            Affichage de <strong>{filteredItems.length}</strong> {config.counterLabel}
          </div>

          <div className="mb-sort-anchor">
            <button
              className="mb-sort-dropdown-btn"
              onClick={() => setIsSortOpen(!isSortOpen)}
            >
              <span>
                {sortOrder === 'popular' && 'Plus populaires'}
                {sortOrder === 'recent' && 'Plus récents'}
                {sortOrder === 'alpha' && 'Ordre alphabétique'}
              </span>
              <ChevronDown size={14} />
            </button>

            {isSortOpen && (
              <div className="mb-sort-menu">
                <button
                  className={`mb-sort-option ${sortOrder === 'popular' ? 'is-active' : ''}`}
                  onClick={() => { setSortOrder('popular'); setIsSortOpen(false); }}
                >
                  Plus populaires
                </button>
                <button
                  className={`mb-sort-option ${sortOrder === 'recent' ? 'is-active' : ''}`}
                  onClick={() => { setSortOrder('recent'); setIsSortOpen(false); }}
                >
                  Plus récents
                </button>
                <button
                  className={`mb-sort-option ${sortOrder === 'alpha' ? 'is-active' : ''}`}
                  onClick={() => { setSortOrder('alpha'); setIsSortOpen(false); }}
                >
                  Ordre alphabétique
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------------
          2. BANNIÈRE FLASH INFO OFFICIELLE (REMPLACE PRO)
          --------------------------------------------------------------------- */}
      <div className="mb-pro-banner mb-flash-banner">
        <span className="mb-flash-badge-inline">
          <Zap size={11} fill="currentColor" color="currentColor" />
          <span>FLASH</span>
        </span>
        <span className="mb-flash-banner-text">
          {currentFlash.title} —{' '}
          <button
            className="mb-pro-banner-link"
            onClick={() => {
              if (onOpenItem) onOpenItem(currentFlash);
            }}
          >
            Consulter l'information
          </button>
        </span>
      </div>

      {/* ---------------------------------------------------------------------
          3. GRILLE DE CARTES MOBBIN (3 À 4 COLONNES RESPONSIVES)
          --------------------------------------------------------------------- */}
      {filteredItems.length === 0 ? (
        <div className="mb-empty-state">
          <Info size={32} />
          <h3>Aucun résultat trouvé</h3>
          <p>Essayez de réinitialiser vos filtres ou de modifier votre domaine de recherche.</p>
          <button
            className="mb-reset-filters-btn"
            onClick={() => setSelectedFilters({})}
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="mb-section-grid">
          {filteredItems.map((item, index) => {
            return (
              <div
                key={item.id || index}
                className="mb-section-card"
                onClick={() => {
                  if (section === 'resources' && onOpenReader) {
                    onOpenReader(item);
                  } else {
                    setModalItem(item);
                  }
                }}
              >
                {/* Boîte de prévisualisation supérieure (style Mobbin avec badge et contenu) */}
                <div className="mb-card-preview-box">
                  <div className="mb-card-top-badge">
                    <Lock size={12} className="mb-card-lock-icon" />
                    <span>{item.type || item.category || 'Officiel'}</span>
                  </div>

                  {/* Prévisualisation dynamique selon la section */}
                  {section === 'news' && <NewsPreviewCard item={item} />}
                  {section === 'resources' && <ResourcePreviewCard item={item} />}
                  {section === 'analyses' && <AnalysisPreviewCard item={item} />}
                  {section === 'guides' && <ToolPreviewCard item={item} />}

                  {/* Bouton d'action au survol (flèche Mobbin) */}
                  <div className="mb-card-hover-action">
                    <div className="mb-card-action-circle">
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>

                {/* Métadonnées inférieures de la carte (Icône + Titre + Sous-titre) */}
                <div className="mb-card-footer">
                  <div className="mb-card-publisher-logo">
                    {section === 'news' && <Newspaper size={18} />}
                    {section === 'resources' && <Scale size={18} />}
                    {section === 'analyses' && <BookOpen size={18} />}
                    {section === 'guides' && <FileCheck size={18} />}
                  </div>
                  <div className="mb-card-details">
                    <h3 className="mb-card-title">{item.title}</h3>
                    <p className="mb-card-subtitle">
                      {item.source || item.desc || item.summary || item.articlesCount || 'Document officiel conforme'}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ---------------------------------------------------------------------
          4. MODAL DE DÉTAIL / LECTURE INTERACTIVE POUR CHAQUE CONTENU
          --------------------------------------------------------------------- */}
      {modalItem && (
        <ItemDetailModal
          item={modalItem}
          section={section}
          onClose={() => setModalItem(null)}
          onOpenReader={onOpenReader}
        />
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------
   COMPOSANTS DE PRÉVISUALISATION VISUELLE DANS LES CARTES MOBBIN
   ------------------------------------------------------------------------- */
function NewsPreviewCard({ item }) {
  return (
    <div className="mb-mini-content-canvas mb-news-canvas">
      <div className="mb-mini-tag-row">
        <span className="mb-mini-pill">{item.category || 'LÉGISLATION'}</span>
        <span className="mb-mini-date">{item.date || 'Octobre 2026'}</span>
      </div>
      <div className="mb-mini-headline">{item.title}</div>
      <p className="mb-mini-excerpt">{item.excerpt}</p>
      <div className="mb-mini-source-badge">
        <Building2 size={11} />
        <span>{item.source || "Ministère de l'Emploi"}</span>
      </div>
    </div>
  );
}

function ResourcePreviewCard({ item }) {
  const articlesCount = item.articlesCount || `${item.nodes?.length || 4} Livres annotés`;
  const firstArticle = item.nodes?.[0]?.articles?.[0] || {
    number: "Article 1",
    title: "Champ d'application",
    content: "Le présent Code est applicable à tous les travailleurs et aux employeurs en Côte d'Ivoire..."
  };

  return (
    <div className="mb-mini-content-canvas mb-legal-canvas">
      <div className="mb-mini-legal-header">
        <span className="mb-mini-seal">RÉPUBLIQUE DE CÔTE D'IVOIRE</span>
        <span className="mb-mini-status-badge">En vigueur</span>
      </div>
      <div className="mb-mini-legal-title">{item.title}</div>
      <div className="mb-mini-article-box">
        <div className="mb-mini-art-num">{firstArticle.number} — {firstArticle.title}</div>
        <div className="mb-mini-art-body">{firstArticle.content}</div>
      </div>
      <div className="mb-mini-legal-footer">
        <span>{articlesCount}</span>
        <span>• Conforme MEPS</span>
      </div>
    </div>
  );
}

function AnalysisPreviewCard({ item }) {
  return (
    <div className="mb-mini-content-canvas mb-analysis-canvas">
      <div className="mb-mini-author-row">
        <div className="mb-mini-avatar">
          <UserCheck size={12} />
        </div>
        <div>
          <div className="mb-mini-author-name">{item.author || "Me Sylvestre Gnahoré"}</div>
          <div className="mb-mini-author-role">{item.role || "Avocat au Barreau"}</div>
        </div>
      </div>
      <div className="mb-mini-headline" style={{ marginTop: '8px' }}>{item.title}</div>
      <div className="mb-mini-quote-callout">
        « {item.summary || "Synthèse pratique des 4 piliers du STC et de la jurisprudence sociale d'Abidjan."} »
      </div>
      <div className="mb-mini-analysis-footer">
        <span className="mb-mini-pill">{item.tag || 'Audit Social'}</span>
        <span className="mb-mini-readtime">{item.readTime || '8 min'}</span>
      </div>
    </div>
  );
}

function ToolPreviewCard({ item }) {
  return (
    <div className="mb-mini-content-canvas mb-tool-canvas">
      <div className="mb-mini-doc-header">
        <span className="mb-mini-pill">{item.type || 'MODÈLES & CONTRATS'}</span>
        <span className="mb-mini-format-pill">{item.format || 'DOCX & PDF'}</span>
      </div>
      <div className="mb-mini-doc-title">{item.title}</div>
      <div className="mb-mini-doc-clauses">
        <div className="mb-mini-clause-line" />
        <div className="mb-mini-clause-line short" />
        <div className="mb-mini-clause-line" />
        <div className="mb-mini-clause-badge">Clause certifiée conforme Art. 18</div>
      </div>
      <div className="mb-mini-tool-footer">
        <span>{item.downloads || '1 420'} téléchargements</span>
        <span className="mb-mini-badge-verified">✓ Conforme 2026</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------
   MODAL DE DÉTAIL D'UN ARTICLE, DÉCRYPTAGE OU MODÈLE
   ------------------------------------------------------------------------- */
function ItemDetailModal({ item, section, onClose, onOpenReader }) {
  const [copied, setCopied] = useState(false);

  const handleCopyCitation = () => {
    navigator.clipboard.writeText(`${item.title} — Source : Socialeg Côte d'Ivoire (2026)`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="socialeg-reader-overlay" onClick={onClose}>
      <div className="socialeg-reader-modal theme-light mb-detail-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header du modal */}
        <div className="reader-top-bar">
          <div className="reader-doc-info">
            {section === 'news' && <Newspaper size={20} color="#1d4ed8" />}
            {section === 'resources' && <Scale size={20} color="#1d4ed8" />}
            {section === 'analyses' && <BookOpen size={20} color="#1d4ed8" />}
            {section === 'guides' && <FileCheck size={20} color="#1d4ed8" />}
            <div>
              <div className="reader-doc-title">{item.title}</div>
              <div style={{ fontSize: '12px', opacity: 0.7 }}>
                {item.source || item.author || item.type || 'Socialeg LegalTech'} • {item.date || 'Octobre 2026'}
              </div>
            </div>
          </div>

          <div className="reader-actions">
            <button className="reader-btn-icon" onClick={handleCopyCitation} title="Copier la référence">
              {copied ? <Check size={16} color="#16a34a" /> : <Share2 size={16} />}
            </button>
            <button className="reader-btn-icon" onClick={onClose} title="Fermer">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Corps du modal */}
        <div className="mb-detail-body">
          <div className="mb-detail-meta-pills">
            <span className="mb-mini-pill">{item.category || item.type || item.tag || 'Droit Social'}</span>
            <span className="mb-status-pill">Statut : En vigueur</span>
            <span className="mb-jurisdiction-pill">Juridiction : Côte d'Ivoire</span>
          </div>

          <h2 className="mb-detail-heading">{item.title}</h2>

          <div className="mb-detail-text">
            {item.excerpt && <p className="mb-detail-lead">{item.excerpt}</p>}
            {item.desc && <p className="mb-detail-desc">{item.desc}</p>}
            {item.summary && <p className="mb-detail-lead">{item.summary}</p>}

            <div className="mb-detail-highlight-card">
              <h4>Cadre d'application & Portée juridique</h4>
              <p>
                Ce contenu est rédigé et certifié selon les dispositions du Code du Travail ivoirien (Loi n° 2015-532), 
                de la Convention Collective Interprofessionnelle (CCIB) et de la jurisprudence constante de la Chambre Sociale de la Cour d'Appel d'Abidjan.
              </p>
            </div>
          </div>

          {/* Actions au bas du modal */}
          <div className="mb-detail-footer-actions">
            {section === 'guides' ? (
              <button
                className="mb-detail-primary-btn"
                onClick={() => {
                  alert(`Téléchargement de : ${item.title}\nFormat certifié avec clauses conformes.`);
                }}
              >
                <Download size={15} />
                <span>Télécharger le modèle ({item.format || 'DOCX'})</span>
              </button>
            ) : section === 'resources' && onOpenReader ? (
              <button
                className="mb-detail-primary-btn"
                onClick={() => {
                  onClose();
                  onOpenReader(item);
                }}
              >
                <BookOpen size={15} />
                <span>Ouvrir dans le lecteur interactif</span>
              </button>
            ) : (
              <button
                className="mb-detail-primary-btn"
                onClick={() => {
                  window.open(item.url || 'https://travail.gouv.ci', '_blank');
                }}
              >
                <ExternalLink size={15} />
                <span>Consulter la source officielle</span>
              </button>
            )}

            <button className="mb-detail-secondary-btn" onClick={onClose}>
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
