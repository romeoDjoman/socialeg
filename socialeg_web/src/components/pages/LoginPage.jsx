import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Mail, 
  Lock, 
  AlertCircle, 
  ShieldCheck, 
  Eye, 
  EyeOff,
  ChevronLeft,
  Sun,
  Moon,
  Laptop
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { SocialegMark } from '../mobbin/MobbinNavbar';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuthStore();
  
  const [email, setEmail] = useState('test@socialeg.com');
  const [password, setPassword] = useState('password');
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState('');
  const [activeTab, setActiveTab] = useState('login'); // 'login' ou 'signup'

  // Thème
  const [themeMode, setThemeMode] = useState(() => {
    return localStorage.getItem('mb-theme-mode') || 'system';
  });

  useEffect(() => {
    const root = document.documentElement;
    const isDark = themeMode === 'dark' || (themeMode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (isDark) {
      root.classList.add('mb-dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('mb-dark');
      root.setAttribute('data-theme', 'light');
    }
    localStorage.setItem('mb-theme-mode', themeMode);
  }, [themeMode]);

  const cycleTheme = () => {
    if (themeMode === 'system') setThemeMode('dark');
    else if (themeMode === 'dark') setThemeMode('light');
    else setThemeMode('system');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');

    try {
      await login(email, password);
      navigate('/app');
    } catch (err) {
      setLocalError(err.message || 'Identifiants invalides ou service indisponible.');
    }
  };

  const handleDemoFill = (demoEmail) => {
    setEmail(demoEmail);
    setPassword('password');
    setLocalError('');
  };

  return (
    <div className={`mb-auth-page ${themeMode === 'dark' ? 'mb-dark' : ''}`}>
      {/* BOUTON RETOUR À L'ACCUEIL */}
      <Link to="/" className="mb-auth-back-link">
        <ChevronLeft size={16} />
        Retour à l'accueil
      </Link>

      {/* BOUTON THÈME */}
      <div className="mb-auth-theme-toggle">
        <button 
          onClick={cycleTheme}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 14px',
            borderRadius: '9999px',
            background: 'var(--mb-bg-secondary)',
            border: '1px solid var(--mb-border)',
            color: 'var(--mb-text-secondary)',
            fontSize: '12.5px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
          title="Changer de thème"
        >
          {themeMode === 'dark' && <Moon size={14} />}
          {themeMode === 'light' && <Sun size={14} />}
          {themeMode === 'system' && <Laptop size={14} />}
          <span style={{ textTransform: 'capitalize' }}>{themeMode}</span>
        </button>
      </div>

      {/* CONTENEUR PRINCIPAL AUTHENTIFICATION MOBBIN */}
      <div className="mb-auth-container">
        <div className="mb-auth-card">
          <div className="mb-auth-header">
            <div className="mb-auth-brand-logo">
              <SocialegMark size={20} />
            </div>
            <h1 className="mb-auth-title">
              {activeTab === 'login' ? 'Bienvenue sur Socialeg' : 'Créer votre compte'}
            </h1>
            <p className="mb-auth-subtitle">
              La LegalTech de référence en Côte d'Ivoire. Accédez à vos textes officiels, calculatrices RH et veille sociale.
            </p>
          </div>

          {/* ONGLET BASCULE (CONNEXION / INSCRIPTION) */}
          <div className="mb-auth-tabs">
            <button
              type="button"
              className={`mb-auth-tab-btn ${activeTab === 'login' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('login')}
            >
              Se connecter
            </button>
            <button
              type="button"
              className={`mb-auth-tab-btn ${activeTab === 'signup' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('signup')}
            >
              Créer un compte
            </button>
          </div>

          {/* ACCÈS RAPIDE COMPTES DE DÉMONSTRATION */}
          <div className="mb-auth-demo-section">
            <span className="mb-auth-demo-label">Comptes de test rapide :</span>
            <div className="mb-auth-demo-pills">
              <button 
                type="button" 
                className="mb-auth-demo-pill"
                onClick={() => handleDemoFill('avocat@socialeg.com')}
              >
                ⚖️ Avocat / Juriste
              </button>
              <button 
                type="button" 
                className="mb-auth-demo-pill"
                onClick={() => handleDemoFill('rh@socialeg.com')}
              >
                🏢 DRH Entreprise
              </button>
              <button 
                type="button" 
                className="mb-auth-demo-pill"
                onClick={() => handleDemoFill('salarie@socialeg.com')}
              >
                👤 Salarié
              </button>
            </div>
          </div>

          {/* FORMULAIRE AUTHENTIFICATION */}
          <form className="mb-auth-form" onSubmit={handleSubmit}>
            {(localError || error) && (
              <div className="mb-auth-error">
                <AlertCircle size={16} />
                <span>{localError || error}</span>
              </div>
            )}

            <div className="mb-auth-field">
              <label className="mb-auth-label" htmlFor="email-input">
                Adresse e-mail professionnelle
              </label>
              <div className="mb-auth-input-wrapper">
                <Mail size={16} className="mb-auth-input-icon" />
                <input
                  id="email-input"
                  className="mb-auth-input"
                  type="email"
                  required
                  placeholder="nom@entreprise.ci"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="mb-auth-field">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <label className="mb-auth-label" htmlFor="password-input">
                  Mot de passe
                </label>
                {activeTab === 'login' && (
                  <span style={{ fontSize: '12px', color: 'var(--mb-accent-blue)', cursor: 'pointer' }}>
                    Mot de passe oublié ?
                  </span>
                )}
              </div>
              <div className="mb-auth-input-wrapper">
                <Lock size={16} className="mb-auth-input-icon" />
                <input
                  id="password-input"
                  className="mb-auth-input"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="mb-auth-input-action"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Masquer' : 'Afficher'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mb-auth-submit-btn"
              disabled={isLoading}
            >
              {isLoading ? (
                'Connexion en cours…'
              ) : (
                <>
                  {activeTab === 'login' ? 'Accéder au Workspace' : 'Créer mon compte'}
                  <ArrowRight size={16} />
                </>
              )}
            </button>

            <button
              type="button"
              className="mb-auth-guest-btn"
              onClick={() => navigate('/app')}
            >
              Continuer sans compte (Mode Invité)
            </button>
          </form>

          <div className="mb-auth-footer-note">
            <ShieldCheck size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px', color: 'var(--mb-badge-green)' }} />
            Données chiffrées & conformes au RGPD et au droit ivoirien.
          </div>
        </div>
      </div>
    </div>
  );
}
