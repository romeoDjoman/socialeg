import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowRight, 
  ChevronDown, 
  ChevronRight, 
  Check, 
  Scale, 
  Briefcase, 
  Shield, 
  FileText, 
  Percent,
  Download,
  Building,
  UserCheck
} from 'lucide-react';
import '../../styles/revolut-exact.css';
import '../../styles/revolut-landing.css';

export default function LandingPage() {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('+225'); // Indicatif Côte d'Ivoire

  const handleStart = (e) => {
    e.preventDefault();
    navigate('/login');
  };

  return (
    <div className="revolut-exact-page">
      {/* 1. TOP HEADER (EXACT MINIMAL REVOLUT STYLE) */}
      <header className="rev-exact-header">
        <Link to="/" className="rev-exact-logo">
          <span>Socialeg</span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <Link to="/login" style={{ color: '#0c0d0e', textDecoration: 'none', fontSize: '15px', fontWeight: 600 }}>
            Se connecter
          </Link>
          <Link 
            to="/app" 
            className="rev-exact-start-btn" 
            style={{ width: 'auto', padding: '0 24px', height: '46px', fontSize: '14px' }}
          >
            Ouvrir le Workspace
            <ArrowRight size={15} />
          </Link>
        </div>
      </header>

      {/* 2. HERO SECTION : EXACT REVOLUT PROMO (WARM STONE CANVAS + PHONE & GREEN PODIUMS) */}
      <section className="rev-exact-hero">
        <div className="rev-exact-hero-left">
          <h1 className="rev-exact-headline">
            Gérez votre droit social, différemment
          </h1>

          <p className="rev-exact-subtext">
            Au siège ou sur vos chantiers, local ou multinational, accédez aux textes de lois ivoiriens, simulez vos soldes de tout compte et maîtrisez les barèmes CNPS en toute simplicité. Inscrivez-vous gratuitement, en un seul clic.{' '}
            <a href="#terms">Les conditions générales s'appliquent.</a>
          </p>

          <p className="rev-exact-callout">
            Téléchargez l'application de bureau Socialeg ou ouvrez le Workspace Web.
          </p>

          {/* DESKTOP ELECTRON DOWNLOADS & WEB ACCESS (MAC & WINDOWS) */}
          <div className="rev-download-grid">
            <div className="rev-download-row">
              {/* Téléchargement Mac */}
              <a 
                href="#download-mac" 
                onClick={(e) => {
                  e.preventDefault();
                  alert("Téléchargement de Socialeg Desktop pour macOS (Apple Silicon & Intel)...");
                }}
                className="rev-download-btn primary"
              >
                <div className="rev-download-info">
                  {/* Apple Icon */}
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.87c.6-.74 1.02-1.76.9-2.79-.9.04-1.97.6-2.6 1.34-.55.63-.99 1.66-.86 2.66.99.08 2.01-.5 2.56-1.21z"/>
                  </svg>
                  <div>
                    <div className="rev-download-text-main">macOS (.dmg)</div>
                    <div className="rev-download-text-sub">Apple Silicon / Intel</div>
                  </div>
                </div>
                <Download size={16} />
              </a>

              {/* Téléchargement Windows */}
              <a 
                href="#download-windows" 
                onClick={(e) => {
                  e.preventDefault();
                  alert("Téléchargement de Socialeg Desktop pour Windows (.exe)...");
                }}
                className="rev-download-btn"
              >
                <div className="rev-download-info">
                  {/* Windows Icon */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.401H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.951-1.799"/>
                  </svg>
                  <div>
                    <div className="rev-download-text-main">Windows (.exe)</div>
                    <div className="rev-download-text-sub">64-bit Installer</div>
                  </div>
                </div>
                <Download size={16} />
              </a>
            </div>

            {/* Accès Web en ligne direct */}
            <Link to="/app" className="rev-exact-start-btn">
              <span>Lancer directement sur le Web</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* RIGHT COLUMN : PROFESSIONAL SAAS LABOR LAW MOCKUP WITH FLOATING WIDGETS */}
        <div className="rev-exact-hero-right">
          <div className="rev-pro-device-wrapper">
            {/* Badge flottant supérieur droit : Code du travail consolidé */}
            <div className="rev-floating-badge badge-top-right">
              <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Scale size={20} />
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#0f172a' }}>Loi n° 2015-532</div>
                <div style={{ fontSize: '11px', color: '#64748b' }}>Code du Travail CI</div>
              </div>
            </div>

            {/* Chassis du smartphone avec écran applicatif réel */}
            <div className="rev-pro-phone-chassis">
              <div className="rev-pro-dynamic-island" />
              <div className="rev-pro-screen">
                <div className="rev-pro-header">
                  <div className="rev-pro-brand">
                    <Scale size={18} color="#2563eb" />
                    <span>Socialeg</span>
                  </div>
                  <div className="rev-pro-country-pill">
                    🇨🇮 Côte d'Ivoire
                  </div>
                </div>

                {/* Carte à la une : Simulateur d'indemnités */}
                <div className="rev-pro-card-featured">
                  <div className="rev-pro-card-tag">Simulateur Officiel</div>
                  <div className="rev-pro-card-title">Indemnités de Rupture</div>
                  <div className="rev-pro-card-meta">
                    <span>Préavis & Licenciement</span>
                    <span>•</span>
                    <span style={{ color: '#4ade80' }}>Conforme CCIB</span>
                  </div>
                </div>

                {/* Grille de raccourcis professionnels */}
                <div className="rev-pro-quick-actions">
                  <div className="rev-pro-action-item">
                    <div className="rev-pro-action-icon" style={{ background: '#eff6ff', color: '#2563eb' }}>
                      <FileText size={16} />
                    </div>
                    <div className="rev-pro-action-label">Code du Travail</div>
                    <div className="rev-pro-action-sub">400+ Articles</div>
                  </div>

                  <div className="rev-pro-action-item">
                    <div className="rev-pro-action-icon" style={{ background: '#f0fdf4', color: '#16a34a' }}>
                      <Percent size={16} />
                    </div>
                    <div className="rev-pro-action-label">Cotisations CNPS</div>
                    <div className="rev-pro-action-sub">Taux & Plafonds</div>
                  </div>
                </div>

                {/* Liste des derniers décrets */}
                <div className="rev-pro-recent-list">
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.04em' }}>
                    Dernières mises à jour
                  </div>
                  <div className="rev-pro-recent-row">
                    <span style={{ fontWeight: 600 }}>Décret SMIG officiel</span>
                    <span style={{ color: '#059669', fontWeight: 700 }}>75 000 FCFA</span>
                  </div>
                  <div className="rev-pro-recent-row">
                    <span style={{ fontWeight: 600 }}>Plafond Retraite CNPS</span>
                    <span style={{ color: '#2563eb', fontWeight: 700 }}>3 375 000 F</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Badge flottant inférieur gauche : Sécurité des calculs */}
            <div className="rev-floating-badge badge-bottom-left">
              <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Shield size={20} />
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#0f172a' }}>Calculs Certifiés</div>
                <div style={{ fontSize: '11px', color: '#64748b' }}>Jurisprudence validée</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION 2 : EXACT REVOLUT DARK PROMO ("Votre salaire, repensé" / "Votre droit du travail, repensé") */}
      <section className="rev-dark-gallery">
        <h2 className="rev-dark-headline">
          Votre droit social, repensé
        </h2>

        <p className="rev-dark-subtitle">
          Calculez avec certitude, consultez les lois en temps réel, automatisez vos préavis et sécurisez vos relations de travail, le tout avec Socialeg.
        </p>

        <Link to="/app" className="rev-dark-pill-cta">
          Découvrir les simulateurs Socialeg
        </Link>

        {/* 3 PHOTO CARDS WITH FLOATING FINANCIAL/LEGAL WIDGETS (EXACT SCREENSHOT 4 REPLICA) */}
        <div className="rev-cards-row">
          {/* Card 1 : Direction RH (Man in jacket in Abidjan) */}
          <div 
            className="rev-feature-photo-card" 
            style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.6)), url("/person_rh.jpg")' }}
          >
            <div>
              {/* Badge flottant supérieur */}
              <div className="rev-floating-metric-badge">
                <div className="rev-floating-metric-label">Solde de tout compte</div>
                <div className="rev-floating-metric-val">2 350 000 F</div>
                <div className="rev-floating-metric-tag">
                  Conforme CCIB <ChevronDown size={12} />
                </div>
              </div>
            </div>

            {/* Barre inférieure blanche */}
            <div className="rev-card-bottom-bar">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="rev-card-icon-bubble" style={{ backgroundColor: '#eff6ff', color: '#2563eb' }}>
                  <Briefcase size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#111827' }}>Indemnité de rupture</div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Calculé aujourd'hui</div>
                </div>
              </div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: '#111827' }}>
                Article 16.7
              </div>
            </div>
          </div>

          {/* Card 2 : Avocat & Juriste (Man with coffee in cafe) */}
          <div 
            className="rev-feature-photo-card" 
            style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.6)), url("/person_lawyer.jpg")' }}
          >
            <div>
              <div className="rev-floating-metric-badge">
                <div className="rev-floating-metric-label">Plafond CNPS Retraite</div>
                <div className="rev-floating-metric-val">3 375 000 F</div>
                <div className="rev-floating-metric-tag">
                  Assiette max <ChevronDown size={12} />
                </div>
              </div>
            </div>

            <div className="rev-card-bottom-bar">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="rev-card-icon-bubble" style={{ backgroundColor: '#f0fdf4', color: '#16a34a' }}>
                  <Shield size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#111827' }}>Cotisation Prévoyance</div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Taux légal 14%</div>
                </div>
              </div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: '#16a34a' }}>
                +15%
              </div>
            </div>
          </div>

          {/* Card 3 : Entreprise & Siège (Architecture Plateau) */}
          <div 
            className="rev-feature-photo-card" 
            style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.6)), url("/building_rh.jpg")' }}
          >
            <div>
              <div className="rev-floating-metric-badge">
                <div className="rev-floating-metric-label">SMIG Côte d'Ivoire</div>
                <div className="rev-floating-metric-val">75 000 F</div>
                <div className="rev-floating-metric-tag">
                  Salaire plancher <ChevronDown size={12} />
                </div>
              </div>
            </div>

            <div className="rev-card-bottom-bar">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="rev-card-icon-bubble" style={{ backgroundColor: '#fff7ed', color: '#ea580c' }}>
                  <Building size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#111827' }}>Décret officiel</div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Grille interprofessionnelle</div>
                </div>
              </div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: '#ea580c' }}>
                En vigueur
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECTION 3 : REVOLUT MEDIA / DARK FEATURE ("Gagnez plus grâce à vos dépenses" -> "Gagnez du temps grâce à l'automatisation RH") */}
      <section className="rev-media-feature">
        <div className="rev-media-container">
          <h2 className="rev-dark-headline" style={{ maxWidth: '800px', margin: '0 auto 20px auto' }}>
            Gagnez du temps grâce à l'automatisation RH
          </h2>
          <p className="rev-dark-subtitle" style={{ maxWidth: '640px' }}>
            En plus d'être précis, nos algorithmes sont conformes à la jurisprudence ivoirienne. Générez vos attestations de travail, bulletins récapitulatifs et courriers de licenciement en un clic.
          </p>
          <div style={{ marginBottom: '36px' }}>
            <Link to="/app" className="rev-dark-pill-cta" style={{ marginBottom: 0 }}>
              Rejoindre Socialeg
            </Link>
          </div>

          <p className="rev-footnote-text">
            Les modules Conventions Collectives et Audit Social avancé sont réservés aux abonnements Pro et Entreprise. Les conditions générales de nos formules s'appliquent.
          </p>
        </div>
      </section>

      {/* 5. SECTION 4 : REVOLUT TRAVEL/SECTION CTA ("Là où votre voyage commence" -> "Là où commence votre sérénité juridique") */}
      <section className="rev-section-cta">
        <div className="rev-caption-label">CONFORMITÉ SOCIALE</div>
        <h2 className="rev-section-title">Là où votre sérénité commence</h2>
        <p className="rev-section-description">
          Des simulations certifiées sans approximations aux mises à jour automatiques du barème CNPS et du SMIG, notre plateforme a tout ce qu'il vous faut pour piloter vos RH sans fausse note.
        </p>
      </section>

      {/* 6. SECTION 5 : OFFERS / 2-COLUMNS CARDS (Dépensez à l'étranger / Plus de 1600 lounges) */}
      <section className="rev-offers-section">
        <div className="rev-offers-grid">
          {/* Card 1 : Calculs certifiés */}
          <div className="rev-offer-card">
            <div className="rev-offer-card-media">
              <img 
                src="/person_rh.jpg" 
                alt="Calculs conformes en Côte d'Ivoire" 
              />
            </div>
            <div className="rev-offer-card-body">
              <h3 className="rev-offer-title">Des calculs certifiés, comme un expert</h3>
              <p className="rev-offer-text">
                Bénéficiez de moteurs de calculs conformes au Code du Travail de 2015 et à la Convention Collective Interprofessionnelle (CCIB).
              </p>
            </div>
          </div>

          {/* Card 2 : Plus de 400 articles et jurisprudences */}
          <div className="rev-offer-card">
            <div className="rev-offer-card-media">
              <img 
                src="/building_rh.jpg" 
                alt="Bibliothèque juridique Socialeg" 
              />
            </div>
            <div className="rev-offer-card-body">
              <h3 className="rev-offer-title">Plus de 400 articles de loi indexés</h3>
              <p className="rev-offer-text">
                Accédez à tous les décrets d'application, arrêtés ministériels et fiches pratiques avec un moteur de recherche ultra-rapide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SECTION 6 : REVOLUT SECURITY BLOCK ("Votre argent est protégé" -> "Vos données et calculs sont protégés") */}
      <section className="rev-security-section">
        <h2 className="rev-dark-headline" style={{ maxWidth: '800px', margin: '0 auto 20px auto' }}>
          Vos données et calculs sont protégés
        </h2>
        <p className="rev-dark-subtitle" style={{ maxWidth: '640px' }}>
          Nos clients nous font confiance pour sécuriser leurs processus RH et leurs données salariales. Nous assurons la confidentialité de vos dossiers avec des normes de sécurité rigoureuses.
        </p>

        <div className="rev-security-cards-grid">
          <div className="rev-security-card">
            <div className="rev-security-card-icon">
              <Shield size={24} />
            </div>
            <div>
              <h3 className="rev-security-card-title">Chiffrement bancaire 256-bit</h3>
              <p className="rev-security-card-desc">
                Vos données salariales et documents sensibles sont chiffrés de bout en bout selon les standards internationaux.
              </p>
            </div>
          </div>

          <div className="rev-security-card">
            <div className="rev-security-card-icon">
              <Scale size={24} />
            </div>
            <div>
              <h3 className="rev-security-card-title">Sources officielles certifiées</h3>
              <p className="rev-security-card-desc">
                Textes légaux sourcés directement auprès du Journal Officiel de Côte d'Ivoire et validés par des praticiens.
              </p>
            </div>
          </div>

          <div className="rev-security-card">
            <div className="rev-security-card-icon">
              <Briefcase size={24} />
            </div>
            <div>
              <h3 className="rev-security-card-title">Support juridique & technique 7j/7</h3>
              <p className="rev-security-card-desc">
                Une équipe réactive pour vous accompagner dans l'interprétation des règles et le paramétrage de vos simulateurs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SECTION 7 : REVOLUT FINAL CTA BANNER ("Rejoignez plus de 80 millions...") */}
      <section className="rev-join-banner">
        <h2>Rejoignez des milliers de professionnels RH et juristes en Côte d'Ivoire</h2>
        <p>Inscrivez-vous gratuitement en 30 secondes. Les conditions générales s'appliquent.</p>
        
        {/* BOUTONS TELECHARGEMENT / WEB CENTRES */}
        <div style={{ maxWidth: '480px', margin: '0 auto' }}>
          <div className="rev-download-row" style={{ marginBottom: '12px' }}>
            <a 
              href="#download-mac" 
              onClick={(e) => {
                e.preventDefault();
                alert("Téléchargement de Socialeg Desktop pour macOS...");
              }}
              className="rev-download-btn primary"
            >
              <div className="rev-download-info">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.87c.6-.74 1.02-1.76.9-2.79-.9.04-1.97.6-2.6 1.34-.55.63-.99 1.66-.86 2.66.99.08 2.01-.5 2.56-1.21z"/>
                </svg>
                <div className="rev-download-text-main">macOS (.dmg)</div>
              </div>
              <Download size={15} />
            </a>

            <a 
              href="#download-windows" 
              onClick={(e) => {
                e.preventDefault();
                alert("Téléchargement de Socialeg Desktop pour Windows...");
              }}
              className="rev-download-btn"
            >
              <div className="rev-download-info">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.401H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.951-1.799"/>
                </svg>
                <div className="rev-download-text-main">Windows (.exe)</div>
              </div>
              <Download size={15} />
            </a>
          </div>

          <Link to="/app" className="rev-exact-start-btn">
            <span>Démarrer sur le Web</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* 9. SECTION 8 : PLANS EN 5 COLONNES DANS LE FOOTER (Standard, Plus, Premium, Metal, Ultra) */}
      <section className="rev-plans-section">
        <h2 className="rev-plans-headline">Choisissez votre formule</h2>
        <div className="rev-plans-grid">
          {/* Plan 1 : Standard */}
          <Link to="/app" className="rev-plan-tile">
            <div>
              <div className="rev-plan-tier-name">Standard</div>
              <div className="rev-plan-price">Gratuit</div>
              <p className="rev-plan-desc">
                Pour gérer vos bases juridiques au quotidien. Accès au Code du Travail, recherche fondamentale et simulateur de préavis.
              </p>
            </div>
            <div className="rev-plan-arrow">
              <ChevronRight size={18} />
            </div>
          </Link>

          {/* Plan 2 : Plus */}
          <Link to="/app" className="rev-plan-tile">
            <div>
              <div className="rev-plan-tier-name">Plus</div>
              <div className="rev-plan-price">4 900 F /mois</div>
              <p className="rev-plan-desc">
                L'abonnement idéal pour les PME et indépendants. Simulations complètes de rupture et export PDF des fiches de calcul.
              </p>
            </div>
            <div className="rev-plan-arrow">
              <ChevronRight size={18} />
            </div>
          </Link>

          {/* Plan 3 : Premium */}
          <Link to="/app" className="rev-plan-tile">
            <div>
              <div className="rev-plan-tier-name">Premium</div>
              <div className="rev-plan-price">14 900 F /mois</div>
              <p className="rev-plan-desc">
                Pour sublimer le quotidien des équipes RH. Barèmes CNPS illimités, veille sociale temps réel et calculs multi-salariés.
              </p>
            </div>
            <div className="rev-plan-arrow">
              <ChevronRight size={18} />
            </div>
          </Link>

          {/* Plan 4 : Pro / Metal */}
          <Link to="/app" className="rev-plan-tile">
            <div>
              <div className="rev-plan-tier-name">Pro</div>
              <div className="rev-plan-price">29 900 F /mois</div>
              <p className="rev-plan-desc">
                Pour cabinets comptables et avocats : intégration des conventions collectives sectorielles, modèles de contrats et support prioritaire.
              </p>
            </div>
            <div className="rev-plan-arrow">
              <ChevronRight size={18} />
            </div>
          </Link>

          {/* Plan 5 : Entreprise / Ultra */}
          <Link to="/app" className="rev-plan-tile">
            <div>
              <div className="rev-plan-tier-name">Entreprise</div>
              <div className="rev-plan-price">Sur devis</div>
              <p className="rev-plan-desc">
                Pour les grands groupes : déploiement sur mesure, connecteurs API SIRH, audit de conformité globale et SLA dédié.
              </p>
            </div>
            <div className="rev-plan-arrow">
              <ChevronRight size={18} />
            </div>
          </Link>
        </div>
      </section>

      {/* 10. LEGAL NOTICE BANNER (EXACT REVOLUT LEGAL PARAGRAPHS) */}
      <section className="rev-legal-fine-print">
        <p>© {new Date().getFullYear()} Socialeg Technologies CI. Tous droits réservés.</p>
        <p>
          Socialeg est une solution logicielle d'assistance juridique et sociale conçue conformément au droit de la République de Côte d'Ivoire. Les simulateurs et calculs sont fournis à titre informatif et indicatif sur la base des textes en vigueur (Code du Travail ivoirien Loi n° 2015-532, Convention Collective Interprofessionnelle, barèmes CNPS).
        </p>
        <p>
          Si vous souhaitez en savoir plus sur les conditions d'utilisation, veuillez consulter nos <a href="#terms">Conditions Générales de Service</a> et notre <a href="#privacy">Politique de Confidentialité</a>.
        </p>
      </section>

      {/* 11. FOOTER MULTI-COLUMNS & SOCIAL LINKS */}
      <footer className="rev-footer">
        <div className="rev-footer-grid">
          <div className="rev-footer-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#fff', fontWeight: 800, fontSize: '22px', marginBottom: '16px' }}>
              <Scale size={22} color="#3b82f6" />
              Socialeg
            </div>
            <p style={{ maxWidth: '300px', margin: 0 }}>
              La première LegalTech sociale de Côte d'Ivoire. Simplifier, automatiser et sécuriser l'application du droit du travail et de la prévoyance sociale.
            </p>
          </div>

          <div className="rev-footer-col">
            <h4>Fonctionnalités</h4>
            <ul className="rev-footer-links">
              <li><Link to="/app">Workspace Legal</Link></li>
              <li><Link to="/app">Simulateurs d'indemnité</Link></li>
              <li><Link to="/app">Code du Travail consolidé</Link></li>
              <li><Link to="/app">Barèmes CNPS</Link></li>
            </ul>
          </div>

          <div className="rev-footer-col">
            <h4>Accès</h4>
            <ul className="rev-footer-links">
              <li><Link to="/login">Espace Utilisateur</Link></li>
              <li><a href="https://socialeg-backend-laravel.onrender.com/admin" target="_blank" rel="noreferrer">Portail Admin</a></li>
              <li><a href="https://socialeg-a5e0d.web.app" target="_blank" rel="noreferrer">Application Mobile</a></li>
            </ul>
          </div>

          <div className="rev-footer-col">
            <h4>Légal</h4>
            <ul className="rev-footer-links">
              <li><a href="#terms">Conditions Générales</a></li>
              <li><a href="#privacy">Politique de Confidentialité</a></li>
              <li><a href="#compliance">Conformité RGPD / CI</a></li>
            </ul>
          </div>
        </div>

        <div style={{ 
          maxWidth: '1180px', 
          margin: '0 auto', 
          paddingTop: '32px', 
          borderTop: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div>
            © {new Date().getFullYear()} Socialeg Technologies. Tous droits réservés.
          </div>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <span>Abidjan, Côte d'Ivoire (FR)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

