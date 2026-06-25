import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const mockUsers = [
  { id: 'u1', name: 'Alice Martin', email: 'alice@socialeg.com', role: 'admin', lastLogin: '2025-10-15' },
  { id: 'u2', name: 'Bob Johnson', email: 'bob@example.com', role: 'user', lastLogin: '2025-10-10' },
  { id: 'u3', name: 'Clara Dubois', email: 'clara@example.com', role: 'editor', lastLogin: '2025-09-28' },
];

const UserList: React.FC = () => {
  const navigate = useNavigate();
  const [users] = useState(mockUsers);

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse' as const,
    backgroundColor: 'var(--md-sys-color-surface)',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  };

  const thStyle = {
    textAlign: 'left' as const,
    padding: '12px 16px',
    borderBottom: '1px solid var(--md-sys-color-outline-variant)',
    color: 'var(--md-sys-color-on-surface-variant)',
    fontWeight: 500,
    fontSize: 'var(--md-sys-typescale-label-large-size)'
  };

  const tdStyle = {
    padding: '10px 16px',
    borderBottom: '1px solid var(--md-sys-color-outline-variant)',
    color: 'var(--md-sys-color-on-surface)',
    fontSize: 'var(--md-sys-typescale-body-medium-size)'
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ margin: 0 }}>Gestion des Utilisateurs</h2>
      </div>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Nom</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Rôle</th>
            <th style={thStyle}>Dernière connexion</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} style={{ transition: 'background-color 0.2s', cursor: 'pointer' }} onClick={() => navigate(`/users/${user.id}`)}>
              <td style={tdStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                   <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--md-sys-color-primary-container)', color: 'var(--md-sys-color-on-primary-container)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                     {user.name.charAt(0)}
                   </div>
                   {user.name}
                </div>
              </td>
              <td style={tdStyle}>{user.email}</td>
              <td style={tdStyle}>
                <span style={{ 
                  padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 500,
                  backgroundColor: user.role === 'admin' ? 'var(--md-sys-color-error-container)' : 'var(--md-sys-color-secondary-container)',
                  color: user.role === 'admin' ? 'var(--md-sys-color-on-error-container)' : 'var(--md-sys-color-on-secondary-container)'
                }}>
                  {user.role.toUpperCase()}
                </span>
              </td>
              <td style={tdStyle}>{user.lastLogin}</td>
              <td style={tdStyle}>
                <button 
                  onClick={(e) => { e.stopPropagation(); navigate(`/users/${user.id}`); }}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--md-sys-color-primary)' }}
                >
                  <span className="material-symbols-outlined">manage_accounts</span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;
