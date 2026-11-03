import React from 'react';
import { SocialegMark } from './MobbinNavbar';

export default function FooterReveal({ onNavigate, onOpenShortcuts, onOpenPro, onOpenSearch }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mb-footer-reveal">
      <div className="mb-footer-reveal-container">
        <div className="mb-footer-grid">
          {/* Colonne 1 & 2 : Marque & Présentation */}
          <div className="mb-footer-brand-col">
            <button
              onClick={() => onNavigate && onNavigate({ tab: 'hub' })}
              className="mb-footer-logo-btn"
              aria-label="Accueil Socialeg"
            >
              <SocialegMark size={22} />
              <span className="mb-footer-brand-title">Socialeg</span>
            </button>
            <p className="mb-footer-brand-desc">
              La référence LegalTech pour le droit du travail et la prévoyance sociale en Côte d&rsquo;Ivoire.
              Textes consolidés, simulateurs certifiés et veille juridique en temps réel.
            </p>
            <div className="mb-footer-copyright">
              &copy; {currentYear} Socialeg LegalTech CI. Tous droits réservés.
            </div>
          </div>

          {/* Colonne 3 : Produits */}
          <div className="mb-footer-nav-col">
            <span className="mb-footer-col-title">Produits</span>
            <button onClick={() => onNavigate && onNavigate({ tab: 'explore' })} className="mb-footer-link">
              Explorer
            </button>
            <button onClick={() => onNavigate && onNavigate({ tab: 'mcp' })} className="mb-footer-link mb-footer-link-badge">
              <span>MCP Server</span>
              <span className="mb-badge-new">Nouveau</span>
            </button>
            <button onClick={() => onOpenPro && onOpenPro()} className="mb-footer-link">
              Tarifs PRO
            </button>
            <button onClick={() => onNavigate && onNavigate({ tab: 'testimonials' })} className="mb-footer-link">
              Témoignages & Cas d&rsquo;usage
            </button>
          </div>

          {/* Colonne 4 : Ressources juridiques */}
          <div className="mb-footer-nav-col">
            <span className="mb-footer-col-title">Ressources</span>
            <button onClick={() => onNavigate && onNavigate({ reader: 0 })} className="mb-footer-link">
              Code du Travail ivoirien
            </button>
            <button onClick={() => onNavigate && onNavigate({ reader: 1 })} className="mb-footer-link">
              Convention CCIB
            </button>
            <button onClick={() => onNavigate && onNavigate({ reader: 2 })} className="mb-footer-link">
              Code de Prévoyance (CNPS)
            </button>
            <button onClick={() => onNavigate && onNavigate({ sim: 1 })} className="mb-footer-link">
              Simulateurs de calcul RH
            </button>
            <button onClick={() => onNavigate && onNavigate({ tab: 'news' })} className="mb-footer-link">
              Fil d&rsquo;actualités sociales
            </button>
          </div>

          {/* Colonne 5 : Entreprise & Légal */}
          <div className="mb-footer-nav-col">
            <span className="mb-footer-col-title">Entreprise</span>
            <button onClick={() => onOpenShortcuts && onOpenShortcuts()} className="mb-footer-link">
              Raccourcis clavier (?)
            </button>
            <button onClick={() => onOpenSearch && onOpenSearch()} className="mb-footer-link">
              Recherche universelle (⌘K)
            </button>
            <a href="#conditions" className="mb-footer-link">
              Conditions Générales
            </a>
            <a href="#confidentialite" className="mb-footer-link">
              Politique de Confidentialité
            </a>
            <a href="mailto:contact@socialeg.ci" className="mb-footer-link">
              Contact & Support RH
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
