import React, { useEffect, useMemo, useState } from 'react';
import {
  TrendingUp, Layers, FileText, Calculator, Workflow, Smartphone, Monitor, Bookmark,
  X, Check, Scale, FolderOpen, Newspaper
} from 'lucide-react';
import { spotlightApps, spotlightScreens, spotlightKeywords, spotlightGroups, heroColumns } from './mobbinData';

/* =========================================================================
   SPOTLIGHT (⌘K) — recherche universelle façon "Search on iOS" de Mobbin
   ========================================================================= */
export function MobbinSpotlight({ onClose, onNavigate, onKeyword }) {
  const [query, setQuery] = useState('');
  const [section, setSection] = useState('trending');
  const [platform, setPlatform] = useState('mobile');

  const nav = [
    { id: 'trending', label: 'Tendances', icon: TrendingUp },
    { id: 'categories', label: 'Domaines', icon: Layers },
    { id: 'texts', label: 'Textes', icon: FileText },
    { id: 'tools', label: 'Outils', icon: Calculator },
    { id: 'flows', label: 'Parcours', icon: Workflow }
  ];

  // Index plat de toutes les entrées pour la recherche libre
  const allEntries = useMemo(() => {
    const rows = [];
    Object.values(spotlightGroups).forEach((groups) =>
      groups.forEach((g) => g.rows.forEach((r) => rows.push({ ...r, group: g.title })))
    );
    heroColumns.forEach((c) => c.items.forEach((i) => rows.push({ label: i.label, action: i.action, group: c.label })));
    const seen = new Set();
    return rows.filter((r) => (seen.has(r.label) ? false : seen.add(r.label)));
  }, []);

  const go = (action) => { onNavigate(action); onClose(); };

  const q = query.trim().toLowerCase();
  const results = q ? allEntries.filter((r) => r.label.toLowerCase().includes(q) || r.group.toLowerCase().includes(q)) : [];

  return (
    <div className="mb-spotlight-backdrop" onClick={onClose}>
      <div className="mb-spotlight-dialog" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Recherche Socialeg">
        <div className="mb-spotlight-top">
          <div className="mb-spotlight-input-row">
            <input
              className="mb-spotlight-input"
              autoFocus
              placeholder="Textes, articles, simulateurs, parcours ou mots-clés…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && results[0]) go(results[0].action);
                else if (e.key === 'Enter' && q) { onKeyword(query.trim()); onClose(); }
              }}
            />
            <div className="mb-spotlight-platform-icons">
              <button className={`mb-spotlight-platform-btn ${platform === 'mobile' ? 'is-active' : ''}`} onClick={() => setPlatform('mobile')} title="Vue mobile"><Smartphone size={17} /></button>
              <button className={`mb-spotlight-platform-btn ${platform === 'desktop' ? 'is-active' : ''}`} onClick={() => setPlatform('desktop')} title="Vue bureau"><Monitor size={17} /></button>
              <button className="mb-spotlight-platform-btn" onClick={() => go({ tab: 'saved' })} title="Enregistrés"><Bookmark size={17} /></button>
            </div>
          </div>
          <button className="mb-spotlight-chip" onClick={() => go({ tab: 'resources' })}>
            <Layers size={14} /> Droit social CI…
          </button>
        </div>

        <div className="mb-spotlight-body">
          <nav className="mb-spotlight-nav">
            {nav.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                className={`mb-spotlight-nav-btn ${section === id && !q ? 'is-active' : ''}`}
                onMouseEnter={() => !q && setSection(id)}
                onClick={() => { setQuery(''); setSection(id); }}
              >
                <Icon size={16} /> {label}
              </button>
            ))}
          </nav>

          <div className="mb-spotlight-content">
            {q ? (
              <div className="mb-spotlight-list-group">
                <div className="mb-spotlight-sec-title">{results.length} résultat(s)</div>
                {results.map((r) => (
                  <div key={r.label} className="mb-spotlight-list-row" onClick={() => go(r.action)}>
                    <span>{r.label}</span>
                    <span className="mb-spotlight-list-count">{r.group}</span>
                  </div>
                ))}
                <div className="mb-spotlight-list-row" onClick={() => { onKeyword(query.trim()); onClose(); }}>
                  <span>Rechercher « {query.trim()} » dans les textes officiels</span>
                  <span className="mb-spotlight-list-count">↵</span>
                </div>
              </div>
            ) : section === 'trending' ? (
              <>
                <div className="mb-spotlight-apps-row">
                  {spotlightApps.map((a) => (
                    <div
                      key={a.label}
                      className="mb-spotlight-app-icon"
                      title={a.title}
                      style={{ background: a.bg, color: a.fg }}
                      onClick={() => go(a.action)}
                    >
                      {a.label}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="mb-spotlight-sec-title">Écrans</div>
                  <div className="mb-spotlight-screens-grid">
                    {spotlightScreens.map((s, i) => (
                      <div
                        key={s.label}
                        className="mb-spotlight-screen-card"
                        style={s.wide ? { gridColumn: 'span 1' } : undefined}
                        onClick={() => go(s.action)}
                      >
                        <span>{s.label}</span>
                        <div style={{ position: 'absolute', right: 10, bottom: -14, width: 44, height: 70, borderRadius: 8, background: i % 2 ? '#f4f4f5' : '#3f3f46', boxShadow: '0 6px 14px rgba(0,0,0,0.35)' }} />
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mb-spotlight-sec-title">Mots-clés</div>
                  <div className="mb-spotlight-pills-wrap">
                    {spotlightKeywords.map((k) => (
                      <button key={k} className="mb-spotlight-pill" onClick={() => { onKeyword(k); onClose(); }}>{k}</button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              spotlightGroups[section].map((g) => (
                <div key={g.title} className="mb-spotlight-list-group">
                  <div className="mb-spotlight-sec-title">{g.title}</div>
                  {g.rows.map((r) => (
                    <div key={r.label} className="mb-spotlight-list-row" onClick={() => go(r.action)}>
                      <span>{r.label}</span>
                      <span className="mb-spotlight-list-count">{r.count.toLocaleString('fr-FR')}</span>
                    </div>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   ENREGISTRÉS — collections de l'utilisateur (squelette de chargement inclus)
   ========================================================================= */
export function MobbinSavedView({ dossiers, resources, news, onNavigate }) {
  const [segment, setSegment] = useState('textes');
  const [loading, setLoading] = useState(true);
  const [collections, setCollections] = useState([]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, [segment]);

  const base = {
    textes: [
      { id: 'c-codes', name: 'Codes & conventions', count: resources.length, icon: Scale, action: { tab: 'resources' } },
      ...collections.filter((c) => c.segment === 'textes')
    ],
    simulations: [
      { id: 'c-dossiers', name: 'Dossiers salariés', count: dossiers.length, icon: FolderOpen, action: { tab: 'dossiers' } },
      ...collections.filter((c) => c.segment === 'simulations')
    ],
    actualites: [
      { id: 'c-veille', name: 'Veille sociale', count: news.length, icon: Newspaper, action: { tab: 'news' } },
      ...collections.filter((c) => c.segment === 'actualites')
    ]
  }[segment];

  const createCollection = () => {
    const name = window.prompt('Nom de la nouvelle collection');
    if (!name || !name.trim()) return;
    setCollections((prev) => [...prev, { id: `c-${Date.now()}`, name: name.trim(), count: 0, segment, icon: null }]);
  };

  return (
    <div className="mb-saved-page tab-fade-in">
      <h1 className="mb-saved-title">Enregistrés</h1>
      <div className="mb-saved-toolbar">
        <div className="mb-segmented-pill">
          {[{ id: 'textes', label: 'Textes' }, { id: 'simulations', label: 'Simulations' }, { id: 'actualites', label: 'Actualités' }].map((s) => (
            <button key={s.id} className={`mb-segmented-btn ${segment === s.id ? 'is-active' : ''}`} onClick={() => setSegment(s.id)}>
              {s.label}
            </button>
          ))}
        </div>
        <div className="mb-filterbar-divider" />
        <button className="mb-create-collection-btn" onClick={createCollection}>Créer une collection</button>
      </div>

      <div className="mb-collections-grid">
        {loading
          ? [0, 1, 2].map((i) => (
              <div key={i} className="mb-collection-card" aria-hidden="true">
                <div className="mb-collection-thumb" />
                <div style={{ height: 12, width: '34%', borderRadius: 6, background: 'var(--mb-bg-secondary)' }} />
                <div style={{ height: 10, width: '16%', borderRadius: 6, background: 'var(--mb-bg-secondary)' }} />
              </div>
            ))
          : base.map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.id} className="mb-collection-card" onClick={() => c.action && onNavigate(c.action)}>
                  <div className="mb-collection-thumb">
                    <div style={{ position: 'relative', width: 120, height: 100 }}>
                      <div style={{ position: 'absolute', left: 0, top: 14, width: 54, height: 78, borderRadius: 10, background: 'var(--mb-bg-tertiary)', transform: 'rotate(-10deg)' }} />
                      <div style={{ position: 'absolute', right: 0, top: 14, width: 54, height: 78, borderRadius: 10, background: 'var(--mb-bg-tertiary)', transform: 'rotate(10deg)' }} />
                      <div style={{ position: 'absolute', left: 30, top: 4, width: 60, height: 90, borderRadius: 10, background: 'var(--mb-bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--mb-text-secondary)' }}>
                        {Icon ? <Icon size={24} /> : <Bookmark size={22} />}
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="mb-collection-name">{c.name}</p>
                    <p className="mb-collection-count">{c.count === 0 ? 'Aucun élément' : `${c.count} élément(s)`}</p>
                  </div>
                </div>
              );
            })}
      </div>
    </div>
  );
}

/* =========================================================================
   MODALE "PASSER PRO" — paywall façon Mobbin (tarifs de démonstration)
   ========================================================================= */
export function MobbinProModal({ onClose }) {
  const [billing, setBilling] = useState('yearly');
  const pro = billing === 'yearly' ? '6 500' : '9 500';
  const proTotal = billing === 'yearly' ? '78 000 FCFA / an (en 1 fois)' : '28 500 FCFA / trimestre';

  const team = billing === 'yearly' ? '10 000' : '14 000';
  const teamTotal = billing === 'yearly' ? '120 000 FCFA / utilisateur / an' : '42 000 FCFA / utilisateur / trimestre';

  const proFeatures = [
    'Tous les 1 311 textes et articles consolidés',
    'Simulateurs RH illimités (Décret 96-200 & CCIB)',
    'Exports officiels PDF & Word certifiés',
    'Veille juridique & alertes en temps réel',
    'Bibliothèque de modèles de contrats RH',
    'Recherche plein texte instantanée (⌘K)'
  ];
  const teamFeatures = [
    'Comptes collaborateurs personnalisés',
    'Dossiers partagés et annotations communes',
    'Gestion centralisée des accès & factures',
    'Support juridique prioritaire à Abidjan',
    'Accès au protocole MCP pour IA d’entreprise'
  ];

  return (
    <div className="mb-pro-modal-backdrop" onClick={onClose}>
      <div className="mb-pro-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Passer Pro">
        <button className="mb-pro-close-btn" onClick={onClose} aria-label="Fermer"><X size={18} /></button>
        <div style={{ textAlign: 'center' }}>
          <div className="mb-pro-3d-badge">PRO</div>
          <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 36px)', fontWeight: 700, letterSpacing: '-0.03em', margin: '0 0 8px' }}>
            Débloquez l’intégralité du droit social ivoirien.
          </h2>
          <p style={{ color: 'var(--mb-text-secondary)', margin: '0 0 20px', fontSize: '15px' }}>
            À partir de {pro} FCFA par mois &bull; Accès immédiat et sans engagement long.
          </p>
          <div className="mb-segmented-pill">
            <button className={`mb-segmented-btn ${billing === 'yearly' ? 'is-active' : ''}`} onClick={() => setBilling('yearly')}>
              Annuel (-30%)
            </button>
            <button className={`mb-segmented-btn ${billing === 'quarterly' ? 'is-active' : ''}`} onClick={() => setBilling('quarterly')}>
              Trimestriel
            </button>
          </div>
          <p style={{ fontSize: 13, color: 'var(--mb-text-secondary)', marginTop: 12 }}>
            <span style={{ color: 'var(--mb-accent-blue)', fontWeight: 600 }}>Économisez 30 %</span> avec l’engagement annuel
          </p>
        </div>

        <div className="mb-pro-pricing-grid">
          <div className="mb-pro-plan-card" style={{ background: 'var(--mb-bg-secondary)', borderColor: 'transparent' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <strong style={{ fontSize: 20 }}>Individuel Pro</strong>
              <span style={{ fontSize: 11, fontWeight: 600, border: '1px solid var(--mb-text-primary)', borderRadius: 99, padding: '1px 8px' }}>Recommandé</span>
            </div>
            <span style={{ fontSize: 13, color: 'var(--mb-text-secondary)', marginTop: 4 }}>Pour juristes, avocats, RH et consultants</span>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, margin: '18px 0' }}>
              <span style={{ fontSize: 34, fontWeight: 700, letterSpacing: '-0.03em' }}>{pro}</span>
              <span style={{ fontSize: 11.5, color: 'var(--mb-text-secondary)', lineHeight: 1.3 }}>
                FCFA / mois<br />
                <strong style={{ color: 'var(--mb-text-primary)' }}>{proTotal}</strong>
              </span>
            </div>
            <button className="mb-get-pro-btn" style={{ height: 44, width: '100%' }} onClick={onClose}>
              Choisir Individuel Pro
            </button>
            <ul className="mb-pro-feature-list">
              {proFeatures.map((f) => <li key={f} className="mb-pro-feature-item"><Check size={15} /><span>{f}</span></li>)}
            </ul>
          </div>

          <div className="mb-pro-plan-card">
            <strong style={{ fontSize: 20 }}>Cabinet &amp; Équipe</strong>
            <span style={{ fontSize: 13, color: 'var(--mb-text-secondary)', marginTop: 4 }}>Pour directions des ressources humaines et cabinets</span>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, margin: '18px 0' }}>
              <span style={{ fontSize: 34, fontWeight: 700, letterSpacing: '-0.03em' }}>{team}</span>
              <span style={{ fontSize: 11.5, color: 'var(--mb-text-secondary)', lineHeight: 1.3 }}>
                FCFA / utilisateur / mois<br />
                <strong style={{ color: 'var(--mb-text-primary)' }}>{teamTotal}</strong>
              </span>
            </div>
            <button className="mb-create-collection-btn" style={{ height: 44, width: '100%' }} onClick={onClose}>
              Créer une formule Équipe
            </button>
            <ul className="mb-pro-feature-list">
              <li className="mb-pro-feature-item" style={{ color: 'var(--mb-text-secondary)' }}>Tout le plan Pro, plus :</li>
              {teamFeatures.map((f) => <li key={f} className="mb-pro-feature-item"><Check size={15} /><span>{f}</span></li>)}
            </ul>
          </div>
        </div>

        {/* Moyens de paiement acceptés en Côte d'Ivoire & International */}
        <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid var(--mb-border)', textAlign: 'center', fontSize: 12, color: 'var(--mb-text-tertiary)' }}>
          <span>Règlements sécurisés en Côte d’Ivoire : </span>
          <strong style={{ color: 'var(--mb-text-secondary)' }}>Wave &bull; Orange Money &bull; MTN Money &bull; Moov Money</strong> (via CinetPay)
          <span style={{ margin: '0 8px' }}>&bull;</span>
          <span>Cartes Visa &amp; Mastercard (via Stripe)</span>
        </div>
      </div>
    </div>
  );
}

