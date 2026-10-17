import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowRight,
  Sun, 
  Moon,
  User,
  LayoutDashboard
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuthStore } from '../../store/useAuthStore';

export default function TopNavBar() {
  const navigate = useNavigate();
  const { 
    effectiveTheme, 
    setTheme, 
    currentView,
    setCurrentView,
    activeActivity,
    setActiveActivity
  } = useApp();
  const { user, isAuthenticated } = useAuthStore();

  const navTabs = [
    { id: 'news', label: 'Actualités' },
    { id: 'explorer', label: 'Textes officiels' },
    { id: 'revues', label: 'Revues' },
    { id: 'tools', label: 'Simulateurs' },
    { id: 'task', label: 'Assistant IA' }
  ];

  return (
    <header className="rev-exact-header" style={{ position: 'relative', height: '80px', padding: '0 48px', borderBottom: '1px solid rgba(0,0,0,0.06)', backgroundColor: 'var(--rev-stone-bg, #efece6)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      {/* 1. GAUCHE : Logo Socialeg exact comme page d'accueil */}
      <Link to="/" className="rev-exact-logo" style={{ textDecoration: 'none' }}>
        <span>Socialeg</span>
      </Link>

      {/* 2. CENTRE : Menu horizontal ultra-épuré (remplace la barre latérale surchargée) */}
      <nav style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {navTabs.map((tab) => {
          const isActive = currentView === 'main' && activeActivity === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setCurrentView('main');
                setActiveActivity(tab.id);
              }}
              style={{
                border: 'none',
                background: isActive ? '#0c0d0e' : 'transparent',
                color: isActive ? '#ffffff' : '#4b525d',
                padding: '8px 18px',
                borderRadius: '9999px',
                fontSize: '14px',
                fontWeight: isActive ? 700 : 500,
                cursor: 'pointer',
                transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.05)';
                  e.currentTarget.style.color = '#0c0d0e';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#4b525d';
                }
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* 3. DROITE : Exactement comme la page d'accueil Section 1 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {/* Bouton bascule jour/nuit discret */}
        <button
          onClick={() => setTheme(effectiveTheme === 'dark' ? 'light' : 'dark')}
          className="rev-topbar-icon-btn"
          style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(215, 210, 201, 0.7)', border: '1px solid rgba(0,0,0,0.06)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0c0d0e' }}
          title={`Mode ${effectiveTheme === 'dark' ? 'clair' : 'sombre'}`}
        >
          {effectiveTheme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        {isAuthenticated ? (
          <button 
            onClick={() => setCurrentView('settings')}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              background: 'transparent', 
              border: 'none', 
              fontSize: '15px', 
              fontWeight: 600, 
              color: '#0c0d0e', 
              cursor: 'pointer' 
            }}
          >
            <User size={16} />
            <span>{user?.name || user?.email?.split('@')[0] || 'Mon Compte'}</span>
          </button>
        ) : (
          <Link to="/login" style={{ color: '#0c0d0e', textDecoration: 'none', fontSize: '15px', fontWeight: 600 }}>
            Se connecter
          </Link>
        )}

        <Link 
          to="/" 
          className="rev-exact-start-btn" 
          style={{ width: 'auto', padding: '0 24px', height: '44px', fontSize: '14px', borderRadius: '9999px', textDecoration: 'none' }}
        >
          <span>Page d'accueil</span>
          <ArrowRight size={15} />
        </Link>
      </div>
    </header>
  );
}

