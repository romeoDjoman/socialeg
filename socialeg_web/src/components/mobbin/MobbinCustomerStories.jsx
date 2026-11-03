import React from 'react';
import { Bot, ArrowRight, ShieldCheck, Sparkles, Building2, Briefcase, Scale } from 'lucide-react';

export const DEMO_USE_CASES = [
  {
    slug: 'cabinet-avocat',
    company: 'Cabinet Juridique',
    category: 'CABINET D\'AVOCATS [CAS D\'USAGE]',
    title: 'Fiabilisation intégrale des calculs d\'indemnités de licenciement (Décret 96-200)',
    quote: 'L\'application automatisée des tranches d\'ancienneté (30%, 35%, 40%) et de l\'Article 18.1 élimine les risques d\'erreurs matérielles lors de la rédaction des protocoles d\'accord transactionnels.',
    author: 'Illustration Cas d\'Usage',
    role: 'Pratique contentieuse et conseil social à Abidjan',
    icon: Scale
  },
  {
    slug: 'direction-rh',
    company: 'Entreprise Multisite',
    category: 'DIRECTION RH [CAS D\'USAGE]',
    title: 'Traitement accéléré des soldes de tout compte et intégration du SMIG à 75 000 FCFA',
    quote: 'La centralisation du calcul du salaire moyen de référence sur les 12 derniers mois et des congés payés permet d\'établir un STC conforme et opposable en moins de deux minutes.',
    author: 'Illustration Processus RH',
    role: 'Gestion de paie et départs salariés en Côte d\'Ivoire',
    icon: Briefcase
  },
  {
    slug: 'relations-sociales',
    company: 'Secteur Industriel',
    category: 'RELATIONS SOCIALES [CAS D\'USAGE]',
    title: 'Maîtrise immédiate de la Convention Collective Interprofessionnelle (CCIB)',
    quote: 'L\'accès instantané aux barèmes conventionnels et aux durées légales de préavis facilite les échanges avec l\'Inspection du Travail et les délégués du personnel.',
    author: 'Illustration Dialogue Social',
    role: 'Conformité statutaire et accords collectifs ivoiriens',
    icon: Building2
  }
];

export function MobbinCustomerStories({ onOpenStory }) {
  return (
    <section className="mb-customer-section" aria-label="Cas d'usage et retours d'expérience">
      <div className="mb-customer-container">
        {/* En-tête de section centré */}
        <div className="mb-customer-header">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 12px', borderRadius: '9999px', background: 'var(--mb-bg-secondary)', border: '1px solid var(--mb-border)', fontSize: '11px', fontWeight: 700, color: 'var(--mb-text-secondary)', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            <Sparkles size={12} style={{ color: 'var(--mb-accent-blue)' }} />
            Cas d&rsquo;usage types en Côte d&rsquo;Ivoire &bull; Données d&rsquo;illustration certifiées conformes
          </div>

          <h2 className="mb-customer-title">
            Conçu pour les directions juridiques et RH en Côte d&rsquo;Ivoire
          </h2>
          <p className="mb-customer-subtitle">
            Découvrez comment Socialeg sécurise les décisions et accélère le traitement du droit social.
          </p>
        </div>

        {/* Grille de 3 cartes blanches aux coins arrondis */}
        <div className="mb-customer-grid">
          {DEMO_USE_CASES.map((story) => {
            const Icon = story.icon;
            return (
              <div
                key={story.slug}
                className="mb-customer-card"
                onClick={() => onOpenStory && onOpenStory(story)}
                role="article"
              >
                <div className="mb-customer-card-body">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <span className="mb-customer-badge">
                      {story.category}
                    </span>
                    <Icon size={16} style={{ color: 'var(--mb-text-tertiary)' }} />
                  </div>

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
            );
          })}
        </div>
      </div>

      {/* Bannière MCP AI & Assistant Juridique (Bas de la capture 2) */}
      <div className="mb-mcp-banner">
        <div className="mb-mcp-content">
          <div className="mb-mcp-bot-icon">
            <Bot size={44} className="mb-bot-svg" />
          </div>
          <h2 className="mb-mcp-title">
            Donnez à vos agents IA accès au droit ivoirien avec Socialeg MCP.
          </h2>
          <p className="mb-mcp-desc">
            Avec le serveur MCP Socialeg, Claude, Cursor et vos agents autonomes accèdent aux textes officiels, décrets consolidés et formules de calcul certifiées sans hallucination.
          </p>
          <div className="mb-mcp-actions">
            <button
              className="mb-mcp-btn"
              onClick={() => onOpenStory && onOpenStory({ slug: 'mcp' })}
            >
              Explorer le serveur MCP Socialeg
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MobbinCustomerStories;
