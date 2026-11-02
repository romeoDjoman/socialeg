'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Lock,
  Pause,
  Play,
  Signal,
  Wifi,
  BatteryFull,
  ArrowRight,
  BookOpen,
  Scale,
  FileText,
  Newspaper,
} from 'lucide-react';
import { ShowcaseCardData, showcaseCards } from '@/data/socialegMobbinData';

function IosStatusBar() {
  return (
    <div className="mb-ios-statusbar">
      <span>9:41</span>
      <span className="mb-ios-icons">
        <Signal size={11} />
        <Wifi size={11} />
        <BatteryFull size={13} />
      </span>
    </div>
  );
}

function ScreenSimulator({ total, salary, years }: { total: number; salary: number; years: number }) {
  const [val, setVal] = useState(total);

  return (
    <div style={{ padding: '6px 16px 16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 13 }}>
        <span>Simulation STC</span>
        <span style={{ opacity: 0.6 }}>✕</span>
      </div>
      <div style={{ marginTop: 10, background: 'rgba(255,255,255,0.08)', borderRadius: 8, padding: '6px 10px', fontSize: 10, opacity: 0.85 }}>
        Ancienneté : <strong>{years} ans</strong>
      </div>
      <div style={{ textAlign: 'center', margin: '22px 0 6px', fontSize: 28, fontWeight: 700, letterSpacing: '-0.03em' }}>
        {Math.round(val / 1000).toLocaleString('fr-FR')}
        <span style={{ fontSize: 14 }}> k</span>
      </div>
      <div style={{ textAlign: 'center', fontSize: 10, opacity: 0.6 }}>FCFA bruts estimés</div>
      <div style={{ marginTop: 16, background: 'rgba(255,255,255,0.08)', borderRadius: 10, padding: '8px 10px', display: 'flex', justifyContent: 'space-between', fontSize: 10 }}>
        <span>
          <strong>Salaire</strong>
          <br />
          <span style={{ opacity: 0.6 }}>{salary.toLocaleString('fr-FR')} FCFA</span>
        </span>
        <span style={{ alignSelf: 'center', background: 'rgba(255,255,255,0.15)', padding: '3px 8px', borderRadius: 99 }}>
          Modifier
        </span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginTop: 14, textAlign: 'center', fontSize: 13, fontWeight: 600 }}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '‹'].map((k) => (
          <span key={k} className="py-1 rounded bg-white/5 cursor-pointer hover:bg-white/10">
            {k}
          </span>
        ))}
      </div>
      <div style={{ marginTop: 'auto', background: '#ffffff', color: '#111', borderRadius: 99, textAlign: 'center', padding: '8px', fontSize: 11, fontWeight: 700 }}>
        Calculer l&rsquo;indemnité
      </div>
    </div>
  );
}

function ScreenNews({ items }: { items: any[] }) {
  return (
    <div style={{ padding: '4px 14px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 14 }}>
        <span style={{ width: 22, height: 22, borderRadius: 99, background: '#111', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10 }}>
          S
        </span>
        socialeg
        <span style={{ marginLeft: 'auto', fontSize: 12 }}>＋ 🔔</span>
      </div>
      <div style={{ fontSize: 11, fontWeight: 700 }}>Vos actualités ›</div>
      {items.map((n) => (
        <div key={n.id} style={{ display: 'flex', gap: 8 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 8,
              flexShrink: 0,
              background: n.tagClass === 'social' ? '#d1fae5' : n.tagClass === 'jurisprudence' ? '#ede9fe' : '#dbeafe',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Newspaper size={16} color="#334155" />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 8, color: '#64748b', fontWeight: 600 }}>{n.category}</div>
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                lineHeight: 1.25,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {n.title}
            </div>
            <div style={{ fontSize: 8, color: '#94a3b8', marginTop: 2 }}>{n.date}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ScreenReader({ doc }: { doc: any }) {
  const art = doc?.nodes?.[0]?.articles?.[0];
  return (
    <div style={{ padding: '6px 16px 16px', display: 'flex', flexDirection: 'column', flex: 1, fontFamily: 'ui-monospace, Menlo, monospace' }}>
      <div style={{ alignSelf: 'center', fontSize: 9, background: 'rgba(49,46,129,0.1)', padding: '2px 8px', borderRadius: 99 }}>
        {doc?.type}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, margin: '12px 0', opacity: 0.6 }}>
        <BookOpen size={14} />
        <Scale size={14} />
        <FileText size={14} />
      </div>
      <div style={{ fontSize: 10.5, fontWeight: 700, marginTop: 16 }}>
        {art?.number} — {art?.title}
      </div>
      <div
        style={{
          fontSize: 9.5,
          lineHeight: 1.5,
          marginTop: 8,
          display: '-webkit-box',
          WebkitLineClamp: 7,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {art?.content}
      </div>
      <div style={{ marginTop: 'auto', textAlign: 'center', fontSize: 9, opacity: 0.6 }}>
        {doc?.articlesCount} &bull; {doc?.status}
      </div>
    </div>
  );
}

function ScreenTemplate({ tool }: { tool: any }) {
  return (
    <div style={{ padding: '6px 16px 16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div style={{ alignSelf: 'flex-end', opacity: 0.6, fontSize: 12 }}>✕</div>
      <div
        style={{
          margin: '20px auto 14px',
          width: 84,
          height: 104,
          borderRadius: 12,
          background: 'linear-gradient(160deg,#fef3c7,#fde68a)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
        }}
      >
        <FileText size={32} color="#92400e" />
      </div>
      <div style={{ textAlign: 'center', fontSize: 11.5, fontWeight: 700, lineHeight: 1.3 }}>
        {tool.title}
      </div>
      <div style={{ textAlign: 'center', fontSize: 9, opacity: 0.6, marginTop: 4 }}>
        {tool.format} &bull; {tool.downloads} téléchargements
      </div>
      <div style={{ marginTop: 'auto', background: 'rgba(255,255,255,0.9)', color: '#111', borderRadius: 99, textAlign: 'center', padding: 8, fontSize: 10.5, fontWeight: 700 }}>
        Télécharger le modèle
      </div>
    </div>
  );
}

export function MobbinShowcaseGrid({
  cards = showcaseCards,
  onOpenCard,
}: {
  cards?: ShowcaseCardData[];
  onOpenCard?: (card: ShowcaseCardData) => void;
}) {
  const [pausedIds, setPausedIds] = useState<string[]>([]);

  const togglePause = (id: string) => {
    setPausedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="mb-showcase-grid">
      {cards.map((card) => (
        <article
          key={card.id}
          className="mb-showcase-card group"
          onClick={() => onOpenCard?.(card)}
          title={card.title}
        >
          {/* Top badges */}
          <div className="mb-card-top-badges">
            <div className="mb-card-badges-left">
              <span className="mb-pill-lock" title={card.locked ? 'Contenu Pro' : 'Accès libre'}>
                <Lock size={12} />
              </span>
              {card.rating && <span className="mb-pill-rating">{card.rating}</span>}
            </div>
            {card.animated && (
              <button
                className="mb-pill-pause"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePause(card.id);
                }}
                aria-label="Pause / lecture"
              >
                {pausedIds.includes(card.id) ? <Play size={11} /> : <Pause size={11} />}
              </button>
            )}
          </div>

          {/* Embedded Device Frame */}
          <div
            className={`mb-phone-frame ${
              card.screen === 'simulator' || card.screen === 'template' ? 'dark-screen' : ''
            } ${card.screen === 'reader' ? 'lavender-screen' : ''}`}
          >
            <IosStatusBar />
            {card.screen === 'simulator' && <ScreenSimulator {...card.data} />}
            {card.screen === 'news' && <ScreenNews items={card.data.items} />}
            {card.screen === 'reader' && <ScreenReader doc={card.data.doc} />}
            {card.screen === 'template' && <ScreenTemplate tool={card.data.tool} />}
          </div>

          {/* Card footer title */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px 2px 14px',
              fontSize: 13.5,
              fontWeight: 600,
              color: 'var(--mb-text-primary)',
            }}
          >
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {card.title}
            </span>
            <ArrowRight size={14} style={{ flexShrink: 0, opacity: 0.6 }} />
          </div>
        </article>
      ))}
    </div>
  );
}

