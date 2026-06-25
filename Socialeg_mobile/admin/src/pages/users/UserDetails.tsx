import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const UserDetails: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '4px 4px 0 0',
    border: 'none',
    borderBottom: '1px solid var(--md-sys-color-on-surface-variant)',
    backgroundColor: 'var(--md-sys-color-surface-variant)',
    color: 'var(--md-sys-color-on-surface)',
    fontSize: 'var(--md-sys-typescale-body-medium-size)',
    marginBottom: '16px',
    outline: 'none'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    color: 'var(--md-sys-color-on-surface-variant)',
    fontSize: '12px',
    fontWeight: 500,
    letterSpacing: '0.4px'
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'var(--md-sys-color-surface)', padding: '24px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px' }}>
        <button 
          onClick={() => navigate('/users')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', marginRight: '16px', color: 'var(--md-sys-color-on-surface)' }}
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 style={{ margin: 0 }}>Profil Utilisateur ({id})</h2>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); navigate('/users'); }}>
        <div>
          <label style={labelStyle}>NOM COMPLET</label>
          <input type="text" style={inputStyle} defaultValue="Alice Martin" disabled />
        </div>
        
        <div>
          <label style={labelStyle}>EMAIL</label>
          <input type="email" style={inputStyle} defaultValue="alice@socialeg.com" disabled />
        </div>

        <div>
          <label style={labelStyle}>RÔLE ET PERMISSIONS</label>
          <select style={inputStyle} defaultValue="admin">
            <option value="user">Utilisateur Standard</option>
            <option value="editor">Éditeur</option>
            <option value="admin">Administrateur</option>
          </select>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '24px' }}>
          <button 
            type="button" 
            onClick={() => navigate('/users')}
            style={{
              backgroundColor: 'transparent',
              color: 'var(--md-sys-color-primary)',
              border: '1px solid var(--md-sys-color-outline)',
              padding: '10px 24px',
              borderRadius: '100px',
              cursor: 'pointer',
              fontWeight: 500
            }}
          >
            Annuler
          </button>
          <button 
            type="submit"
            style={{
              backgroundColor: 'var(--md-sys-color-primary)',
              color: 'var(--md-sys-color-on-primary)',
              border: 'none',
              padding: '10px 24px',
              borderRadius: '100px',
              cursor: 'pointer',
              fontWeight: 500
            }}
          >
            Sauvegarder les permissions
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserDetails;
