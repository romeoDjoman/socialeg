import React from 'react';
import { NavLink } from 'react-router-dom';

const SidebarNavigation: React.FC = () => {
  const navStyle = {
    width: '256px', // Standard M3 Drawer width is 360 or 256 for standard density
    backgroundColor: 'var(--md-sys-color-surface)',
    borderRight: '1px solid var(--md-sys-color-outline-variant)',
    display: 'flex',
    flexDirection: 'column' as const,
    padding: '12px',
  };

  const getLinkStyle = ({ isActive }: { isActive: boolean }) => ({
    display: 'flex',
    alignItems: 'center',
    padding: '16px',
    borderRadius: '100px', // M3 fully rounded active states
    textDecoration: 'none',
    color: isActive ? 'var(--md-sys-color-on-secondary-container)' : 'var(--md-sys-color-on-surface)',
    backgroundColor: isActive ? 'var(--md-sys-color-secondary-container)' : 'transparent',
    fontWeight: isActive ? 700 : 500,
    marginBottom: '8px',
    transition: 'background-color 0.2s',
  });

  return (
    <nav style={navStyle}>
      <div style={{ padding: '16px', fontSize: '20px', fontWeight: 500, marginBottom: '24px', letterSpacing: '0.1px' }}>
        Socialeg Admin
      </div>
      <NavLink to="/news" style={getLinkStyle}>
        <span className="material-symbols-outlined" style={{ marginRight: '16px' }}>article</span>
        Actualités
      </NavLink>
      <NavLink to="/articles" style={getLinkStyle}>
        <span className="material-symbols-outlined" style={{ marginRight: '16px' }}>gavel</span>
        Articles Juridiques
      </NavLink>
      <NavLink to="/legal" style={getLinkStyle}>
        <span className="material-symbols-outlined" style={{ marginRight: '16px' }}>account_balance</span>
        Codes & Lois
      </NavLink>
      <NavLink to="/analyses" style={getLinkStyle}>
        <span className="material-symbols-outlined" style={{ marginRight: '16px' }}>history_edu</span>
        Analyses & Revues
      </NavLink>
      <NavLink to="/tools" style={getLinkStyle}>
        <span className="material-symbols-outlined" style={{ marginRight: '16px' }}>work</span>
        Outils Pratiques
      </NavLink>
      <NavLink to="/users" style={getLinkStyle}>
        <span className="material-symbols-outlined" style={{ marginRight: '16px' }}>group</span>
        Users
      </NavLink>
    </nav>
  );
};

export default SidebarNavigation;
