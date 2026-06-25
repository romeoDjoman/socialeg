import React from 'react';
import { useLocation } from 'react-router-dom';

const TopAppBar: React.FC = () => {
  const location = useLocation();
  const getTitle = () => {
    if (location.pathname.startsWith('/news')) return 'Actualités';
    if (location.pathname.startsWith('/users')) return 'Users';
    return 'Dashboard';
  };

  const barStyle = {
    height: '64px',
    backgroundColor: 'var(--md-sys-color-surface)',
    display: 'flex',
    alignItems: 'center',
    padding: '0 24px',
    borderBottom: '1px solid var(--md-sys-color-outline-variant)',
    color: 'var(--md-sys-color-on-surface)'
  };

  return (
    <header style={barStyle}>
      <h1 style={{ margin: 0, fontSize: 'var(--md-sys-typescale-title-large-size)', fontWeight: 'var(--md-sys-typescale-title-large-weight)' }}>
        {getTitle()}
      </h1>
      <div style={{ flex: 1 }} />
      <button style={{ 
        background: 'none', border: 'none', cursor: 'pointer', 
        color: 'var(--md-sys-color-on-surface)', display: 'flex', alignItems: 'center',
        padding: '8px', borderRadius: '50%'
      }}>
        <span className="material-symbols-outlined">account_circle</span>
      </button>
    </header>
  );
};

export default TopAppBar;
