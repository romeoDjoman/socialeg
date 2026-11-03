import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import {
  ArrowRight,
  Mail,
  Lock,
  Phone,
  User,
  Briefcase,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Eye,
  EyeOff,
  ChevronLeft,
  Sun,
  Moon,
  Laptop
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { authService } from '../../services/authService';
import { SocialegMark } from '../mobbin/MobbinNavbar';

const DIAL_CODES = [
  { code: '+225', country: 'Côte d’Ivoire', flag: '🇨🇮' },
  { code: '+221', country: 'Sénégal', flag: '🇸🇳' },
  { code: '+229', country: 'Bénin', flag: '🇧🇯' },
  { code: '+228', country: 'Togo', flag: '🇹🇬' },
  { code: '+233', country: 'Ghana', flag: '🇬🇭' },
  { code: '+33', country: 'France', flag: '🇫🇷' },
  { code: '+1', country: 'USA / Canada', flag: '🇺🇸' }
];

const PROFILE_TYPES = [
  { id: 'avocat', label: 'Avocat / Juriste d’entreprise' },
  { id: 'rh', label: 'Directeur / Responsable RH' },
  { id: 'salarie', label: 'Salarié / Délégué du personnel' },
  { id: 'magistrat', label: 'Magistrat / Auxiliaire de justice' },
  { id: 'etudiant', label: 'Étudiant en droit' },
  { id: 'autre', label: 'Autre profession' }
];

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register, isLoading, error, validationErrors, clearErrors } = useAuthStore();

  const [activeTab, setActiveTab] = useState('login'); // 'login' | 'signup' | 'forgot'
  
  // Champs Connexion
  const [loginEmail, setLoginEmail] = useState('avocat@socialeg.com');
  const [loginPassword, setLoginPassword] = useState('password');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Champs Inscription
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [phoneDial, setPhoneDial] = useState('+225');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [profileType, setProfileType] = useState('rh');
  const [signupPassword, setSignupPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);

  // Champs Mot de passe oublié
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);

  const [localError, setLocalError] = useState('');

  // Gestion du thème clair / sombre
  const [themeMode, setThemeMode] = useState(() => {
    return localStorage.getItem('mb-theme-mode') || 'system';
  });

  useEffect(() => {
    const root = document.documentElement;
    const isDark =
      themeMode === 'dark' ||
      (themeMode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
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

  // Redirection post-connexion
  const redirectTarget = location.state?.from?.pathname || '/';

  // Soumission Connexion
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    clearErrors();

    try {
      await login(loginEmail, loginPassword);
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      setLocalError(err.message || 'Identifiants invalides.');
    }
  };

  // Soumission Inscription
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    clearErrors();

    // Validation du numéro de téléphone
    const cleanNumber = phoneNumber.replace(/[\s.-]/g, '');
    if (!cleanNumber) {
      setLocalError('Le numéro de téléphone est obligatoire.');
      return;
    }

    // Format E.164 : pour la Côte d'Ivoire (+225), le plan de numérotation à 10 chiffres (01, 05, 07) conserve le préfixe
    const fullPhoneNumber = cleanNumber.startsWith('+')
      ? cleanNumber
      : `${phoneDial}${cleanNumber}`;

    try {
      await register({
        email: signupEmail,
        password: signupPassword,
        phone: fullPhoneNumber,
        firstName,
        lastName,
        profileType
      });
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      const msg = err.message === 'validation.phone'
        ? 'Numéro de téléphone invalide pour l’indicatif sélectionné (ex: 07 01 02 03 04).'
        : err.message || 'Erreur lors de la création du compte.';
      setLocalError(msg);
    }
  };

  // Soumission Mot de passe oublié
  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    setForgotSuccess('');
    setForgotLoading(true);

    try {
      await authService.forgotPassword(forgotEmail);
      setForgotSuccess(
        'Un lien de réinitialisation a été envoyé si cette adresse correspond à un compte actif.'
      );
    } catch (err) {
      setLocalError(err.message || 'Impossible d’envoyer le lien de réinitialisation.');
    } finally {
      setForgotLoading(false);
    }
  };

  // Remplissage rapide démo
  const handleDemoFill = (email) => {
    setLoginEmail(email);
    setLoginPassword('password');
    setLocalError('');
    clearErrors();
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

      {/* CONTENEUR PRINCIPAL AUTHENTIFICATION */}
      <div className="mb-auth-container" style={{ maxWidth: activeTab === 'signup' ? '490px' : '440px' }}>
        <div className="mb-auth-card">
          <div className="mb-auth-header">
            <div className="mb-auth-brand-logo">
              <SocialegMark size={20} />
            </div>
            <h1 className="mb-auth-title">
              {activeTab === 'login' && 'Bienvenue sur Socialeg'}
              {activeTab === 'signup' && 'Créer votre compte Socialeg'}
              {activeTab === 'forgot' && 'Mot de passe oublié'}
            </h1>
            <p className="mb-auth-subtitle">
              {activeTab === 'login' &&
                'La LegalTech de référence en Côte d’Ivoire. Accédez à vos textes officiels et calculatrices RH.'}
              {activeTab === 'signup' &&
                'Rejoignez les directions juridiques et RH ivoiriennes. Inscription rapide et sécurisée.'}
              {activeTab === 'forgot' &&
                'Saisissez votre adresse e-mail professionnelle pour recevoir un lien de réinitialisation.'}
            </p>
          </div>

          {/* ONGLET BASCULE (CONNEXION / INSCRIPTION) */}
          {activeTab !== 'forgot' && (
            <div className="mb-auth-tabs">
              <button
                type="button"
                className={`mb-auth-tab-btn ${activeTab === 'login' ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveTab('login');
                  setLocalError('');
                  clearErrors();
                }}
              >
                Se connecter
              </button>
              <button
                type="button"
                className={`mb-auth-tab-btn ${activeTab === 'signup' ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveTab('signup');
                  setLocalError('');
                  clearErrors();
                }}
              >
                Créer un compte
              </button>
            </div>
          )}

          {/* ACCÈS RAPIDE COMPTES DE DÉMONSTRATION (Mode Connexion) */}
          {activeTab === 'login' && (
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
          )}

          {/* MESSAGE D'ERREUR GLOBAL */}
          {(localError || error) && (
            <div className="mb-auth-error" style={{ marginBottom: '16px' }}>
              <AlertCircle size={16} style={{ flexShrink: 0 }} />
              <span>{localError || error}</span>
            </div>
          )}

          {/* MESSAGE DE SUCCÈS (Mot de passe oublié) */}
          {forgotSuccess && (
            <div className="mb-auth-success" style={{ marginBottom: '16px' }}>
              <CheckCircle2 size={16} style={{ flexShrink: 0 }} />
              <span>{forgotSuccess}</span>
            </div>
          )}

          {/* 1. FORMULAIRE DE CONNEXION */}
          {activeTab === 'login' && (
            <form className="mb-auth-form" onSubmit={handleLoginSubmit}>
              <div className="mb-auth-field">
                <label className="mb-auth-label" htmlFor="login-email">
                  Adresse e-mail professionnelle
                </label>
                <div className="mb-auth-input-wrapper">
                  <Mail size={16} className="mb-auth-input-icon" />
                  <input
                    id="login-email"
                    className="mb-auth-input"
                    type="email"
                    required
                    placeholder="nom@entreprise.ci"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="mb-auth-field">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <label className="mb-auth-label" htmlFor="login-password">
                    Mot de passe
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('forgot');
                      setForgotEmail(loginEmail);
                      setLocalError('');
                      clearErrors();
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      fontSize: '12px',
                      color: 'var(--mb-accent-blue)',
                      cursor: 'pointer',
                      padding: 0
                    }}
                  >
                    Mot de passe oublié ?
                  </button>
                </div>
                <div className="mb-auth-input-wrapper">
                  <Lock size={16} className="mb-auth-input-icon" />
                  <input
                    id="login-password"
                    className="mb-auth-input"
                    type={showLoginPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="mb-auth-input-action"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    aria-label={showLoginPassword ? 'Masquer' : 'Afficher'}
                  >
                    {showLoginPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="mb-auth-submit-btn" disabled={isLoading}>
                {isLoading ? (
                  'Connexion en cours…'
                ) : (
                  <>
                    <span>Accéder au Workspace</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>

              <button
                type="button"
                className="mb-auth-guest-btn"
                onClick={() => navigate(redirectTarget)}
              >
                Continuer sans compte (Mode Invité)
              </button>
            </form>
          )}

          {/* 2. FORMULAIRE D'INSCRIPTION COMPLÈTE */}
          {activeTab === 'signup' && (
            <form className="mb-auth-form" onSubmit={handleRegisterSubmit}>
              {/* Prénom & Nom */}
              <div className="mb-auth-row-2">
                <div className="mb-auth-field">
                  <label className="mb-auth-label" htmlFor="signup-firstname">
                    Prénom
                  </label>
                  <div className="mb-auth-input-wrapper">
                    <User size={16} className="mb-auth-input-icon" />
                    <input
                      id="signup-firstname"
                      className="mb-auth-input"
                      type="text"
                      placeholder="Koffi"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>
                </div>

                <div className="mb-auth-field">
                  <label className="mb-auth-label" htmlFor="signup-lastname">
                    Nom
                  </label>
                  <div className="mb-auth-input-wrapper">
                    <User size={16} className="mb-auth-input-icon" />
                    <input
                      id="signup-lastname"
                      className="mb-auth-input"
                      type="text"
                      placeholder="Kan"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Email professionnel */}
              <div className="mb-auth-field">
                <label className="mb-auth-label" htmlFor="signup-email">
                  Adresse e-mail professionnelle *
                </label>
                <div className="mb-auth-input-wrapper">
                  <Mail size={16} className="mb-auth-input-icon" />
                  <input
                    id="signup-email"
                    className="mb-auth-input"
                    type="email"
                    required
                    placeholder="koffi.kan@entreprise.ci"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                  />
                </div>
                {validationErrors?.email && (
                  <span className="mb-field-error">{validationErrors.email[0]}</span>
                )}
              </div>

              {/* Téléphone obligatoire avec sélecteur d'indicatif (défaut +225) */}
              <div className="mb-auth-field">
                <label className="mb-auth-label" htmlFor="signup-phone">
                  Numéro de téléphone professionnel *
                </label>
                <div className="mb-phone-input-group">
                  <select
                    className="mb-phone-dial-select"
                    value={phoneDial}
                    onChange={(e) => setPhoneDial(e.target.value)}
                    aria-label="Indicatif pays"
                  >
                    {DIAL_CODES.map((d) => (
                      <option key={d.code} value={d.code}>
                        {d.flag} {d.code}
                      </option>
                    ))}
                  </select>

                  <div className="mb-auth-input-wrapper mb-phone-number-input">
                    <Phone size={16} className="mb-auth-input-icon" />
                    <input
                      id="signup-phone"
                      className="mb-auth-input"
                      type="tel"
                      required
                      placeholder="07 01 02 03 04"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                  </div>
                </div>
                {validationErrors?.phone && (
                  <span className="mb-field-error">{validationErrors.phone[0]}</span>
                )}
              </div>

              {/* Type de profil */}
              <div className="mb-auth-field">
                <label className="mb-auth-label" htmlFor="signup-profile-type">
                  Votre profil métier
                </label>
                <div className="mb-auth-input-wrapper">
                  <select
                    id="signup-profile-type"
                    className="mb-auth-select"
                    value={profileType}
                    onChange={(e) => setProfileType(e.target.value)}
                  >
                    {PROFILE_TYPES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Mot de passe */}
              <div className="mb-auth-field">
                <label className="mb-auth-label" htmlFor="signup-password">
                  Mot de passe (min. 6 caractères) *
                </label>
                <div className="mb-auth-input-wrapper">
                  <Lock size={16} className="mb-auth-input-icon" />
                  <input
                    id="signup-password"
                    className="mb-auth-input"
                    type={showSignupPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    placeholder="••••••••"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="mb-auth-input-action"
                    onClick={() => setShowSignupPassword(!showSignupPassword)}
                    aria-label={showSignupPassword ? 'Masquer' : 'Afficher'}
                  >
                    {showSignupPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {validationErrors?.password && (
                  <span className="mb-field-error">{validationErrors.password[0]}</span>
                )}
              </div>

              <button type="submit" className="mb-auth-submit-btn" disabled={isLoading}>
                {isLoading ? (
                  'Création du compte…'
                ) : (
                  <>
                    <span>Créer mon compte</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          )}

          {/* 3. VUE MOT DE PASSE OUBLIÉ */}
          {activeTab === 'forgot' && (
            <form className="mb-auth-form" onSubmit={handleForgotSubmit}>
              <div className="mb-auth-field">
                <label className="mb-auth-label" htmlFor="forgot-email">
                  Adresse e-mail du compte
                </label>
                <div className="mb-auth-input-wrapper">
                  <Mail size={16} className="mb-auth-input-icon" />
                  <input
                    id="forgot-email"
                    className="mb-auth-input"
                    type="email"
                    required
                    placeholder="nom@entreprise.ci"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                  />
                </div>
              </div>

              <button type="submit" className="mb-auth-submit-btn" disabled={forgotLoading}>
                {forgotLoading ? 'Envoi en cours…' : 'Envoyer le lien de réinitialisation'}
              </button>

              <button
                type="button"
                className="mb-auth-guest-btn"
                onClick={() => {
                  setActiveTab('login');
                  setForgotSuccess('');
                  setLocalError('');
                }}
              >
                Retour à la connexion
              </button>
            </form>
          )}

          <div className="mb-auth-footer-note">
            <ShieldCheck
              size={14}
              style={{
                display: 'inline',
                verticalAlign: 'middle',
                marginRight: '4px',
                color: 'var(--mb-badge-green)'
              }}
            />
            Données chiffrées & conformes au RGPD et à la législation ivoirienne.
          </div>
        </div>
      </div>
    </div>
  );
}
