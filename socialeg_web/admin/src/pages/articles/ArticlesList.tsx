import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { legalApi, LegalArticle } from '../../services/api/legal';

const ArticlesList: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<LegalArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchArticles(); }, []);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const articles = await legalApi.getAllArticles();
      setData(articles);
    } catch (err) {
      console.error('Error fetching articles:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette ressource ?')) {
      try {
        await legalApi.deleteArticle(id);
        setData(prev => prev.filter(a => a.id !== id));
      } catch (err) {
        console.error('Error deleting article:', err);
      }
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

  const formatDate = (isoDate?: string) => {
    if (!isoDate) return '-';
    try { return new Date(isoDate).toLocaleDateString('fr-FR'); }
    catch { return isoDate; }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ margin: 0 }}>Ressources juridiques</h2>
          <p style={{ margin: '4px 0 0', color: 'var(--md-sys-color-on-surface-variant)', fontSize: '14px' }}>
            Droit du Travail & Prévoyance Sociale
          </p>
        </div>
        <button
          onClick={() => navigate('/articles/new')}
          style={{
            backgroundColor: 'var(--md-sys-color-primary)',
            color: 'var(--md-sys-color-on-primary)',
            border: 'none', padding: '10px 24px', borderRadius: '100px',
            cursor: 'pointer', display: 'flex', alignItems: 'center',
            fontWeight: 500, fontSize: '14px', gap: '8px'
          }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>add</span>
          Nouvelle ressource
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '48px', color: 'var(--md-sys-color-on-surface-variant)' }}>
          Chargement des ressources...
        </div>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Titre</th>
              <th style={thStyle}>Catégorie</th>
              <th style={thStyle}>Auteur</th>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Accès</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ ...tdStyle, textAlign: 'center', padding: '32px' }}>
                  Aucune ressource trouvée.
                </td>
              </tr>
            ) : data.map((item) => (
              <tr key={item.id} style={{ transition: 'background-color 0.2s', cursor: 'pointer' }}
                onClick={() => navigate(`/articles/${item.id}`)}>
                <td style={{ ...tdStyle, maxWidth: '320px' }}>
                  <div style={{ fontWeight: 500 }}>{item.title}</div>
                  {item.excerpt && (
                    <div style={{ fontSize: '12px', color: 'var(--md-sys-color-on-surface-variant)', marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '300px' }}>
                      {item.excerpt}
                    </div>
                  )}
                </td>
                <td style={tdStyle}>
                  <span style={{
                    display: 'inline-block', padding: '4px 10px', borderRadius: '100px',
                    fontSize: '12px', fontWeight: 500,
                    backgroundColor: item.category === 'Droit du travail'
                      ? 'var(--md-sys-color-primary-container)'
                      : 'var(--md-sys-color-tertiary-container)',
                    color: item.category === 'Droit du travail'
                      ? 'var(--md-sys-color-on-primary-container)'
                      : 'var(--md-sys-color-on-tertiary-container)',
                  }}>
                    {item.category}
                  </span>
                </td>
                <td style={tdStyle}>{item.author || '-'}</td>
                <td style={tdStyle}>{formatDate(item.publishDate)}</td>
                <td style={tdStyle}>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: '4px',
                    color: item.premium ? '#d4a017' : 'var(--md-sys-color-primary)',
                    fontWeight: 500, fontSize: '13px'
                  }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                      {item.premium ? 'workspace_premium' : 'lock_open'}
                    </span>
                    {item.premium ? 'Premium' : 'Gratuit'}
                  </span>
                </td>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={(e) => { e.stopPropagation(); navigate(`/articles/${item.id}`); }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--md-sys-color-primary)' }}>
                      <span className="material-symbols-outlined">edit</span>
                    </button>
                    <button onClick={(e) => item.id && handleDelete(e, item.id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--md-sys-color-error)' }}>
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

export default ArticlesList;
