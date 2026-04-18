import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { legalApi, LegalDocument } from '../../services/api/legal';

const LegalDocumentsList: React.FC = () => {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState<LegalDocument[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const docs = await legalApi.getDocuments();
      setDocuments(docs);
    } catch (err) {
      console.error('Error fetching legal documents:', err);
    } finally {
      setLoading(false);
    }
  };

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
    padding: '16px',
    borderBottom: '1px solid var(--md-sys-color-outline-variant)',
    color: 'var(--md-sys-color-on-surface-variant)',
    fontWeight: 500,
    fontSize: '14px'
  };

  const tdStyle = {
    padding: '16px',
    borderBottom: '1px solid var(--md-sys-color-outline-variant)',
    color: 'var(--md-sys-color-on-surface)',
    fontSize: '14px'
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ margin: 0 }}>Codes & Lois</h2>
          <p style={{ margin: '4px 0 0', color: 'var(--md-sys-color-on-surface-variant)', fontSize: '14px' }}>
            Gestion des textes juridiques structurés
          </p>
        </div>
        <button
          onClick={() => navigate('/legal/new')}
          style={{
            backgroundColor: 'var(--md-sys-color-primary)',
            color: 'var(--md-sys-color-on-primary)',
            border: 'none', padding: '10px 24px', borderRadius: '100px',
            cursor: 'pointer', display: 'flex', alignItems: 'center',
            fontWeight: 500, fontSize: '14px', gap: '8px'
          }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>add</span>
          Nouveau Code/Loi
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '48px', color: 'var(--md-sys-color-on-surface-variant)' }}>
          Chargement des textes...
        </div>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Titre</th>
              <th style={thStyle}>Type</th>
              <th style={thStyle}>Date Promulgation</th>
              <th style={thStyle}>Statut</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {documents.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ ...tdStyle, textAlign: 'center', padding: '32px' }}>
                  Aucun texte juridique trouvé.
                </td>
              </tr>
            ) : documents.map((doc) => (
              <tr key={doc.id} style={{ transition: 'background-color 0.2s', cursor: 'pointer' }}
                onClick={() => navigate(`/legal/${doc.id}/hierarchy`)}>
                <td style={tdStyle}>
                  <div style={{ fontWeight: 500 }}>{doc.title}</div>
                  <div style={{ fontSize: '12px', color: 'var(--md-sys-color-on-surface-variant)' }}>
                    {doc.officialSource}
                  </div>
                </td>
                <td style={tdStyle}>
                   <span style={{
                    display: 'inline-block', padding: '4px 10px', borderRadius: '100px',
                    fontSize: '12px', fontWeight: 500,
                    backgroundColor: 'var(--md-sys-color-secondary-container)',
                    color: 'var(--md-sys-color-on-secondary-container)',
                  }}>
                    {doc.type}
                  </span>
                </td>
                <td style={tdStyle}>{doc.promulgationDate || '-'}</td>
                <td style={tdStyle}>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: '4px',
                    color: doc.status === 'PUBLISHED' ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-error)',
                    fontWeight: 500, fontSize: '13px'
                  }}>
                    {doc.status}
                  </span>
                </td>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={(e) => { e.stopPropagation(); navigate(`/legal/${doc.id}`); }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--md-sys-color-primary)' }}>
                      <span className="material-symbols-outlined">edit</span>
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); navigate(`/legal/${doc.id}/hierarchy`); }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--md-sys-color-primary)' }}
                      title="Gérer la hiérarchie"
                    >
                      <span className="material-symbols-outlined">account_tree</span>
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); /* TODO: Implement delete */ }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--md-sys-color-error)' }}
                      title="Supprimer"
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default LegalDocumentsList;
