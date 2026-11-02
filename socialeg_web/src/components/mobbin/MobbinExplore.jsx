import React, { useState } from 'react';
import { Lock, Pause, Play, SlidersHorizontal, Signal, Wifi, BatteryFull, ArrowRight, Scale, BookOpen, Newspaper, FileText, Zap } from 'lucide-react';
import { heroColumns } from './mobbinData';

/* -------------------------------------------------------------------------
   Carte d'aperçu flottante au survol d'un élément du méga-index (UX Mobbin)
   ------------------------------------------------------------------------- */
function HoverPreview({ type, label }) {
  const sides = {
    domain: ['Codes', 'Décrets', 'Arrêtés', 'CCIB', 'Avis'],
    text: ['Livre I', 'Livre II', 'Livre III', 'Annexes', 'Index'],
    tool: ['Situation', 'Salaire', 'Préavis', 'Congés', 'Résultat'],
    flow: ['Étape 1', 'Étape 2', 'Étape 3', 'Étape 4', 'Fin']
  }[type] || [];
  const options = {
    domain: ['Tous les textes', 'En vigueur', 'Consolidés 2026', 'Abrogés'],
    text: ['Articles', 'Sommaire', 'Annotations', 'Jurisprudence'],
    tool: ['Licenciement', 'Rupture conv.', 'Démission', 'Retraite'],
    flow: ['Préparer', 'Calculer', 'Notifier', 'Archiver']
  }[type] || [];

  return (
    <div className="mb-hover-preview-card" aria-hidden="true">
      <div className="mb-preview-statusbar"><span>9:41</span><span>●●● ▮</span></div>
      <div className="mb-preview-pillbar"><span>Filtrer</span><span>Trier</span><span>Socialeg</span></div>
      <div className="mb-preview-body">
        <div className="mb-preview-title"><span>{label}</span><span style={{ color: '#94a3b8' }}>✕</span></div>
        <div className="mb-preview-split">
          <div className="mb-preview-side">
            {sides.map((s, i) => <span key={s} className={i === 0 ? 'active' : ''}>{s}</span>)}
          </div>
          <div className="mb-preview-options">
            {options.map((o, i) => (
              <div key={o} className="mb-preview-radio">
                <span className={`mb-preview-radio-dot ${i === 2 ? 'checked' : ''}`} />
                {o}
              </div>
            ))}
          </div>
        </div>
        <div className="mb-preview-footer">
          <span className="mb-preview-clear">Effacer</span>
          <span className="mb-preview-apply">Ouvrir</span>
        </div>
      </div>
    </div>
  );
}

export function MobbinHeroIndex({ onNavigate }) {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="mb-hero-grid" aria-label="Index Socialeg">
      {heroColumns.map((col) => (
        <div className="mb-hero-col" key={col.id}>
          <span className="mb-hero-col-label">{col.label}</span>
          <div className="mb-hero-col-list">
            {col.items.map((item) => {
              const key = `${col.id}-${item.label}`;
              return (
                <div
                  key={key}
                  className="mb-hero-item"
                  onMouseEnter={() => setHovered(key)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => onNavigate(item.action)}
                  role="link"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && onNavigate(item.action)}
                >
                  {item.label}
                  {hovered === key && <HoverPreview type={col.preview} label={item.label} />}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}

/* -------------------------------------------------------------------------
   Barre de navigation principale du site (comme dans le mobile) & Barre Flash
   ------------------------------------------------------------------------- */
export function MobbinFilterBar({
  activeTab,
  onNavigate,
  domain,
  setDomain,
  onOpenFilter,
  flashNews,
  showFlash = true
}) {
  // Navigation principale du site (comme dans l'application mobile Socialeg)
  const navTabs = [
    { id: 'news', label: 'Actualité' },
    { id: 'resources', label: 'Textes officiels' },
    { id: 'analyses', label: 'Décryptages' },
    { id: 'guides', label: 'Modèles' }
  ];

  const currentFlash = flashNews || {
    title: "Revalorisation du SMIG à 75 000 FCFA & révision de la grille conventionnelle",
    actionTab: "news"
  };

  return (
    <>
      <div className="mb-filterbar">
        <div className="mb-filterbar-left">
          <div className="mb-segmented-pill" role="tablist" aria-label="Domaine">
            {[{ id: 'travail', label: 'Travail' }, { id: 'prevoyance', label: 'Prévoyance' }].map((d) => (
              <button
                key={d.id}
                className={`mb-segmented-btn ${domain === d.id ? 'is-active' : ''}`}
                onClick={() => setDomain(d.id)}
              >
                {d.label}
              </button>
            ))}
          </div>

          <div className="mb-filterbar-divider" />

          {/* Navigation principale du site */}
          <nav className="mb-tabs-list" role="tablist" aria-label="Navigation principale Socialeg">
            {navTabs.map((t) => (
              <button
                key={t.id}
                className={`mb-tab-btn ${activeTab === t.id ? 'is-active' : ''}`}
                onClick={() => onNavigate({ tab: t.id })}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>

        <button className="mb-filter-action-btn" onClick={onOpenFilter}>
          <SlidersHorizontal size={17} />
          <span>Filtrer</span>
        </button>
      </div>

      {/* Barre Flash Info (remplace la barre Pro) */}
      {showFlash && (
        <div className="mb-pro-banner mb-flash-banner">
          <span className="mb-flash-badge-inline">
            <Zap size={11} fill="currentColor" color="currentColor" />
            <span>FLASH</span>
          </span>
          <span className="mb-flash-banner-text">
            {currentFlash.title} —{' '}
            <button
              className="mb-pro-banner-link"
              onClick={() => onNavigate({ tab: currentFlash.actionTab || 'news' })}
            >
              Consulter l'information
            </button>
          </span>
        </div>
      )}
    </>
  );
}

/* -------------------------------------------------------------------------
   Écrans "téléphone" miniatures représentant chaque contenu Socialeg
   ------------------------------------------------------------------------- */
function IosStatusBar() {
  return (
    <div className="mb-ios-statusbar">
      <span>9:41</span>
      <span className="mb-ios-icons"><Signal size={11} /><Wifi size={11} /><BatteryFull size={13} /></span>
    </div>
  );
}

function ScreenSimulator({ total, salary, years }) {
  return (
    <div style={{ padding: '6px 16px 16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 13 }}>
        <span>Simulation STC</span><span style={{ opacity: 0.6 }}>✕</span>
      </div>
      <div style={{ marginTop: 10, background: 'rgba(255,255,255,0.08)', borderRadius: 8, padding: '6px 10px', fontSize: 10, opacity: 0.85 }}>
        Ancienneté : <strong>{years} ans</strong>
      </div>
      <div style={{ textAlign: 'center', margin: '26px 0 6px', fontSize: 30, fontWeight: 700, letterSpacing: '-0.03em' }}>
        {Math.round(total / 1000).toLocaleString('fr-FR')}<span style={{ fontSize: 14 }}> k</span>
      </div>
      <div style={{ textAlign: 'center', fontSize: 10, opacity: 0.6 }}>FCFA bruts estimés</div>
      <div style={{ marginTop: 18, background: 'rgba(255,255,255,0.08)', borderRadius: 10, padding: '8px 10px', display: 'flex', justifyContent: 'space-between', fontSize: 10 }}>
        <span><strong>Salaire</strong><br /><span style={{ opacity: 0.6 }}>{salary.toLocaleString('fr-FR')} FCFA</span></span>
        <span style={{ alignSelf: 'center', background: 'rgba(255,255,255,0.15)', padding: '3px 8px', borderRadius: 99 }}>Modifier</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginTop: 18, textAlign: 'center', fontSize: 14, fontWeight: 600 }}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '‹'].map((k) => <span key={k}>{k}</span>)}
      </div>
      <div style={{ marginTop: 'auto', background: '#ffffff', color: '#111', borderRadius: 99, textAlign: 'center', padding: '8px', fontSize: 11, fontWeight: 700 }}>
        Continuer
      </div>
    </div>
  );
}

function ScreenNews({ items }) {
  return (
    <div style={{ padding: '4px 14px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 14 }}>
        <span style={{ width: 22, height: 22, borderRadius: 99, background: '#111', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10 }}>S</span>
        socialeg<span style={{ marginLeft: 'auto', fontSize: 12 }}>＋ 🔔</span>
      </div>
      <div style={{ fontSize: 11, fontWeight: 700 }}>Vos actualités ›</div>
      {items.map((n) => (
        <div key={n.id} style={{ display: 'flex', gap: 8 }}>
          <div style={{ width: 44, height: 44, borderRadius: 8, flexShrink: 0, background: n.tagClass === 'social' ? '#d1fae5' : n.tagClass === 'jurisprudence' ? '#ede9fe' : '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Newspaper size={16} color="#334155" />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 8, color: '#64748b', fontWeight: 600 }}>{n.category}</div>
            <div style={{ fontSize: 10, fontWeight: 700, lineHeight: 1.25, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{n.title}</div>
            <div style={{ fontSize: 8, color: '#94a3b8', marginTop: 2 }}>{n.date}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ScreenReader({ doc }) {
  const art = doc?.nodes?.[0]?.articles?.[0];
  return (
    <div style={{ padding: '6px 16px 16px', display: 'flex', flexDirection: 'column', flex: 1, fontFamily: 'ui-monospace, Menlo, monospace' }}>
      <div style={{ alignSelf: 'center', fontSize: 9, background: 'rgba(49,46,129,0.1)', padding: '2px 8px', borderRadius: 99 }}>{doc?.type}</div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, margin: '12px 0', opacity: 0.6 }}>
        <BookOpen size={14} /><Scale size={14} /><FileText size={14} />
      </div>
      <div style={{ fontSize: 10.5, fontWeight: 700, marginTop: 30 }}>{art?.number} — {art?.title}</div>
      <div style={{ fontSize: 9.5, lineHeight: 1.5, marginTop: 8, display: '-webkit-box', WebkitLineClamp: 9, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {art?.content}
      </div>
      <div style={{ marginTop: 'auto', textAlign: 'center', fontSize: 9, opacity: 0.6 }}>{doc?.articlesCount} · {doc?.status}</div>
    </div>
  );
}

function ScreenTemplate({ tool }) {
  return (
    <div style={{ padding: '6px 16px 16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div style={{ alignSelf: 'flex-end', opacity: 0.6, fontSize: 12 }}>✕</div>
      <div style={{ margin: '24px auto 14px', width: 92, height: 112, borderRadius: 12, background: 'linear-gradient(160deg,#fef3c7,#fde68a)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 20px rgba(0,0,0,0.2)' }}>
        <FileText size={34} color="#92400e" />
      </div>
      <div style={{ textAlign: 'center', fontSize: 11.5, fontWeight: 700, lineHeight: 1.3 }}>{tool.title}</div>
      <div style={{ textAlign: 'center', fontSize: 9, opacity: 0.6, marginTop: 4 }}>{tool.format} · {tool.downloads} téléchargements</div>
      <div style={{ marginTop: 'auto', background: 'rgba(255,255,255,0.9)', color: '#111', borderRadius: 99, textAlign: 'center', padding: 8, fontSize: 10.5, fontWeight: 700 }}>
        Télécharger le modèle
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------
   Grille de cartes vitrines (4 colonnes, style Mobbin)
   ------------------------------------------------------------------------- */
export function MobbinShowcaseGrid({ cards, onOpenCard, pausedIds, togglePause }) {
  if (cards.length === 0) {
    return (
      <div style={{ padding: '60px 0', textAlign: 'center', color: 'var(--mb-text-secondary)' }}>
        Aucun contenu pour ce filtre.
      </div>
    );
  }
  return (
    <div className="mb-showcase-grid">
      {cards.map((card) => (
        <article key={card.id} className="mb-showcase-card" onClick={() => onOpenCard(card)} title={card.title}>
          <div className="mb-card-top-badges">
            <div className="mb-card-badges-left">
              <span className="mb-pill-lock" title={card.locked ? 'Contenu Pro' : 'Accès libre'}><Lock size={12} /></span>
              {card.rating && <span className="mb-pill-rating">{card.rating}</span>}
            </div>
            {card.animated && (
              <button
                className="mb-pill-pause"
                onClick={(e) => { e.stopPropagation(); togglePause(card.id); }}
                aria-label="Pause / lecture"
              >
                {(Array.isArray(pausedIds) ? pausedIds.includes(card.id) : !!pausedIds?.[card.id]) ? <Play size={11} /> : <Pause size={11} />}
              </button>
            )}
          </div>

          <div className={`mb-phone-frame ${card.screen === 'simulator' || card.screen === 'template' ? 'dark-screen' : ''} ${card.screen === 'reader' ? 'lavender-screen' : ''}`}>
            <IosStatusBar />
            {card.screen === 'simulator' && <ScreenSimulator {...card.data} />}
            {card.screen === 'news' && <ScreenNews items={card.data.items} />}
            {card.screen === 'reader' && <ScreenReader doc={card.data.doc} />}
            {card.screen === 'template' && <ScreenTemplate tool={card.data.tool} />}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 2px 14px', fontSize: 13, fontWeight: 600, color: 'var(--mb-text-primary)' }}>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{card.title}</span>
            <ArrowRight size={14} style={{ flexShrink: 0, opacity: 0.6 }} />
          </div>
        </article>
      ))}
    </div>
  );
}
