import React from 'react';
import { Bot, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export const CUSTOMER_STORIES = [
  {
    slug: 'cursor',
    company: 'Cursor',
    category: 'SaaS / Devtools',
    title: 'How Cursor offloads the 20% to Mobbin, so the team can build the 80%',
    quote: 'Mobbin is like having an archive of every great interaction designed in the last ten years right at our fingertips.',
    author: 'Aman Sanger',
    role: 'Co-Founder at Cursor'
  },
  {
    slug: 'sanctum',
    company: 'Sanctum',
    category: 'Fintech',
    title: 'How Sanctum\'s solo designer became a "1.5x designer team" without hiring',
    quote: 'I can find real UX solutions to complex wallet and staking interactions in seconds.',
    author: 'FP Lee',
    role: 'Lead Product Designer at Sanctum'
  },
  {
    slug: 'okx',
    company: 'OKX',
    category: 'Fintech',
    title: "How OKX's designers study apps that aren't available in their market",
    quote: 'Mobbin gives our international team instant visibility into market-specific design nuances.',
    author: 'Elena Rostova',
    role: 'Global UX Director at OKX'
  }
];

export function MobbinCustomerStories({ onOpenStory }) {
  return (
    <section className="mb-customer-section" aria-label="Témoignages utilisateurs">
      <div className="mb-customer-container">
        {/* En-tête de section centré */}
        <div className="mb-customer-header">
          <h2 className="mb-customer-title">
            Approuvé par les directions juridiques et RH en Côte d&rsquo;Ivoire
          </h2>
          <p className="mb-customer-subtitle">
            Découvrez comment nos utilisateurs gagnent un temps précieux avec Socialeg.
          </p>
        </div>

        {/* Grille de 3 cartes blanches aux coins arrondis */}
        <div className="mb-customer-grid">
          {CUSTOMER_STORIES.map((story) => (
            <div
              key={story.slug}
              className="mb-customer-card"
              onClick={() => onOpenStory && onOpenStory(story)}
              role="article"
            >
              <div className="mb-customer-card-body">
                <span className="mb-customer-badge">
                  {story.category}
                </span>

                <h3 className="mb-customer-card-title">
                  {story.title}
                </h3>

                <p className="mb-customer-card-quote">
                  &ldquo;{story.quote}&rdquo;
                </p>
              </div>

              <div className="mb-customer-card-footer">
                <div className="mb-customer-author">{story.author}</div>
                <div className="mb-customer-role">{story.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bannière MCP AI & Assistant Juridique (Bas de la capture 2) */}
      <div className="mb-mcp-banner">
        <div className="mb-mcp-content">
          <div className="mb-mcp-bot-icon">
            <Bot size={44} className="mb-bot-svg" />
          </div>
          <h2 className="mb-mcp-title">
            Donnez à vos agents IA accès au droit ivoirien avec Mobbin MCP.
          </h2>
          <p className="mb-mcp-desc">
            Avec le serveur MCP Socialeg &amp; Mobbin, Cursor, Claude et vos agents de codage peuvent sourcer et vérifier les articles de lois en temps réel sans hallucination.
          </p>
          <div className="mb-mcp-actions">
            <button
              className="mb-mcp-btn"
              onClick={() => onOpenStory && onOpenStory({ slug: 'mcp' })}
            >
              Démarrer avec le serveur MCP
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MobbinCustomerStories;
