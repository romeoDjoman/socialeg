import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Scale, 
  ArrowRight, 
  Mail, 
  Lock, 
  AlertCircle, 
  CheckCircle2, 
  ShieldCheck, 
  Eye, 
  EyeOff,
  ChevronLeft
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import '../../styles/revolut-landing.css';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuthStore();
  
  const [email, setEmail] = useState('test@socialeg.com');
  const [password, setPassword] = useState('password');
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState('');
  const [activeTab, setActiveTab] = useState('login'); // 'login' ou 'signup'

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
    <div className="rev-landing" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <div className="rev-hero-glow" style={{ top: '5%' }}></div>

      {/* TOP HEADER */}
      <header className="rev-nav" style={{ position: 'relative', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <Link to="/" className="rev-nav-logo">
          <div className="rev-nav-logo-badge">
            <Scale size={18} color="#ffffff" />
          </div>
          <span>Socialeg</span>
        </Link>

        <Link to="/" className="rev-btn rev-btn-ghost" style={{ fontSize: '13px' }}>
          <ChevronLeft size={16} />
          Retour à l'accueil
        </Link>
      </header>

      {/* MAIN AUTH CONTAINER (REVOLUT CLEAN CARD STYLE) */}
      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', zIndex: 1 }}>
        <div style={{
          width: '100%',
          maxWidth: '480px',
          background: 'linear-gradient(180deg, #121316 0%, #0a0a0c 100%)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: '32px',
          padding: '44px 36px',
          boxShadow: '0 30px 80px -20px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.05)',
          textAlign: 'left'
        }}>
          {/* BADGE */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '5px 12px', borderRadius: '9999px', background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.3)', color: '#60a5fa', fontSize: '12px', fontWeight: 600, marginBottom: '20px' }}>
            <ShieldCheck size={14} />
            Connexion sécurisée SSL 256-bit
          </div>

          <h1 style={{ fontFamily: 'var(--rev-font-display)', fontSize: '30px', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em', marginBottom: '8px', lineHeight: 1.15 }}>
            Bienvenue sur votre espace.
          </h1>
          <p style={{ color: 'var(--rev-text-secondary-dark)', fontSize: '14px', lineHeight: 1.5, marginBottom: '28px' }}>
            Accédez à l'intégralité du Code du travail, aux simulateurs d'indemnités et aux revues juridiques.
          </p>

          {/* TAB SWITCH (CONNEXION / INSCRIPTION) */}
          <div style={{ 
            display: 'flex', 
            background: 'rgba(255,255,255,0.04)', 
            padding: '4px', 
            borderRadius: '9999px', 
            marginBottom: '28px',
            border: '1px solid rgba(255,255,255,0.06)' 
          }}>
            <button
              type="button"
              onClick={() => setActiveTab('login')}
              style={{
                flex: 1,
                padding: '10px 0',
                borderRadius: '9999px',
                border: 'none',
                background: activeTab === 'login' ? '#ffffff' : 'transparent',
                color: activeTab === 'login' ? '#000000' : 'var(--rev-text-secondary-dark)',
                fontSize: '13.5px',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              Se connecter
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('signup')}
              style={{
                flex: 1,
                padding: '10px 0',
                borderRadius: '9999px',
                border: 'none',
                background: activeTab === 'signup' ? '#ffffff' : 'transparent',
                color: activeTab === 'signup' ? '#000000' : 'var(--rev-text-secondary-dark)',
                fontSize: '13.5px',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              Créer un compte
            </button>
          </div>

          {(localError || error) && (
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px', 
              padding: '12px 16px', 
              borderRadius: '14px', 
              background: 'rgba(239, 68, 68, 0.1)', 
              border: '1px solid rgba(239, 68, 68, 0.25)', 
              color: '#f87171', 
              fontSize: '13px', 
              marginBottom: '20px' 
            }}>
              <AlertCircle size={16} />
              <span>{localError || error}</span>
            </div>
          )}

          {/* FORM */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: '#d1d5db', marginBottom: '6px' }}>
                Adresse e-mail
              </label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Mail size={16} color="#9ca3af" style={{ position: 'absolute', left: '16px' }} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nom@entreprise.ci"
                  style={{
                    width: '100%',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '14px',
                    padding: '13px 16px 13px 44px',
                    color: '#ffffff',
                    fontSize: '14px',
                    outline: 'none',
                    transition: 'border-color 0.2s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.12)'}
                />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <label style={{ fontSize: '12.5px', fontWeight: 600, color: '#d1d5db' }}>
                  Mot de passe
                </label>
                <a href="#forgot" style={{ fontSize: '12px', color: '#60a5fa', textDecoration: 'none' }}>
                  Mot de passe oublié ?
                </a>
              </div>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Lock size={16} color="#9ca3af" style={{ position: 'absolute', left: '16px' }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  style={{
                    width: '100%',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '14px',
                    padding: '13px 44px 13px 44px',
                    color: '#ffffff',
                    fontSize: '14px',
                    outline: 'none',
                    transition: 'border-color 0.2s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.12)'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '16px',
                    background: 'none',
                    border: 'none',
                    color: '#9ca3af',
                    cursor: 'pointer',
                    display: 'flex'
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="rev-btn rev-btn-white"
              style={{
                width: '100%',
                padding: '15px 0',
                marginTop: '10px',
                fontSize: '15px',
                fontWeight: 700,
                opacity: isLoading ? 0.7 : 1,
                cursor: isLoading ? 'not-allowed' : 'pointer'
              }}
            >
              {isLoading ? 'Connexion en cours...' : (
                <>
                  <span>Accéder à Socialeg</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* DEMO ACCOUNTS QUICK-FILL (FACILITATE TESTING) */}
          <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9ca3af', marginBottom: '10px' }}>
              Identifiants de démonstration rapides
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => handleDemoFill('test@socialeg.com')}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  color: '#e5e7eb',
                  fontSize: '11.5px',
                  cursor: 'pointer'
                }}
              >
                test@socialeg.com
              </button>
              <button
                type="button"
                onClick={() => handleDemoFill('cra.djoman@gmail.com')}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  color: '#e5e7eb',
                  fontSize: '11.5px',
                  cursor: 'pointer'
                }}
              >
                Admin (cra.djoman)
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER NOTE */}
      <footer style={{ textAlign: 'center', padding: '24px', color: 'var(--rev-text-muted-dark)', fontSize: '12px' }}>
        © {new Date().getFullYear()} Socialeg Technologies CI • Plateforme juridique et RH
      </footer>
    </div>
  );
}
