import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { newsApi, News } from '../../services/api/news';

const NewsList: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const news = await newsApi.getAll();
      setData(news);
    } catch (err) {
      console.error('Error fetching news:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette actualité ?')) {
      try {
        await newsApi.delete(id.toString());
        setData(prev => prev.filter(n => n.id !== id));
      } catch (err) {
        console.error('Error deleting news:', err);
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

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'published': return 'var(--md-sys-color-primary)';
      case 'draft': return 'var(--md-sys-color-outline)';
      case 'archived': return 'var(--md-sys-color-error)';
      default: return 'var(--md-sys-color-on-surface)';
    }
  };

  const formatDate = (isoDate?: string) => {
    if (!isoDate) return '-';
    try {
      return new Date(isoDate).toLocaleDateString('fr-FR');
    } catch {
      return isoDate;
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ margin: 0 }}>Gestion des actualités</h2>
        <button 
          onClick={() => navigate('/news/new')}
          style={{
            backgroundColor: 'var(--md-sys-color-primary)',
            color: 'var(--md-sys-color-on-primary)',
            border: 'none',
            padding: '10px 24px',
            borderRadius: '100px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            fontWeight: 500,
            fontSize: '14px',
            gap: '8px'
          }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>add</span>
          Créer un article
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '48px', color: 'var(--md-sys-color-on-surface-variant)' }}>
          Chargement des actualités...
        </div>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Titre</th>
              <th style={thStyle}>Auteur</th>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Statut</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ ...tdStyle, textAlign: 'center', padding: '32px' }}>
                  Aucune actualité trouvée.
                </td>
              </tr>
            ) : data.map((item) => (
              <tr key={item.id} style={{ transition: 'background-color 0.2s', cursor: 'pointer' }} onClick={() => navigate(`/news/${item.id}`)}>
                <td style={tdStyle}>{item.title}</td>
                <td style={tdStyle}>{item.author || '-'}</td>
                <td style={tdStyle}>{formatDate(item.publishDate)}</td>
                <td style={tdStyle}>
                  <span style={{ 
                    color: getStatusColor(item.status), 
                    fontWeight: 500,
                    textTransform: 'capitalize' 
                  }}>
                    {item.status}
                  </span>
                </td>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button 
                      onClick={(e) => { e.stopPropagation(); navigate(`/news/${item.id}`); }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--md-sys-color-primary)' }}
                    >
                      <span className="material-symbols-outlined">edit</span>
                    </button>
                    <button 
                      onClick={(e) => item.id && handleDelete(e, item.id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--md-sys-color-error)' }}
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

export default NewsList;
