import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toolsApi, Tool } from '../../services/api/tools';

const ToolsList: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<Tool[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<string>('');

  useEffect(() => {
    fetchTools();
  }, [categoryFilter]);

  const fetchTools = async () => {
    try {
      setLoading(true);
      const res = await toolsApi.getAll(categoryFilter || undefined);
      setData(res);
    } catch (err) {
      console.error('Error fetching tools:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet outil ?')) {
      try {
        await toolsApi.delete(id);
        setData(prev => prev.filter(t => t.id !== id));
      } catch (err) {
        console.error('Error deleting:', err);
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

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'Contrats': return 'var(--md-sys-color-primary)';
      case 'Modèles': return 'var(--md-sys-color-tertiary)';
      case 'Guides pratiques': return 'var(--md-sys-color-secondary)';
      default: return 'var(--md-sys-color-outline)';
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
        <h2 style={{ margin: 0 }}>Gestion des Outils (Contrats, Modèles, Guides)</h2>
        <div style={{ display: 'flex', gap: '16px' }}>
          <select 
            value={categoryFilter} 
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: '1px solid var(--md-sys-color-outline-variant)',
              backgroundColor: 'var(--md-sys-color-surface)'
            }}
          >
            <option value="">Toutes les catégories</option>
            <option value="Contrats">Contrats</option>
            <option value="Modèles">Modèles</option>
            <option value="Guides pratiques">Guides pratiques</option>
          </select>
          <button 
            onClick={() => navigate('/tools/new')}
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
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>add_box</span>
            Ajouter un Outil
          </button>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '48px', color: 'var(--md-sys-color-on-surface-variant)' }}>
          Chargement des outils...
        </div>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Titre</th>
              <th style={thStyle}>Catégorie</th>
              <th style={thStyle}>Fichier</th>
              <th style={thStyle}>Téléchargements</th>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={6} style={{...tdStyle, textAlign: 'center', padding: '32px'}}>
                  Aucun outil trouvé.
                </td>
              </tr>
            ) : data.map(tool => (
              <tr 
                key={tool.id}
                onClick={() => navigate(`/tools/${tool.id}`)}
                style={{ cursor: 'pointer', transition: 'background-color 0.2s' }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--md-sys-color-surface-container)'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <td style={{...tdStyle, fontWeight: 500, maxWidth: '250px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                  {tool.title}
                </td>
                <td style={tdStyle}>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: 500,
                    backgroundColor: 'var(--md-sys-color-surface-container-highest)',
                    color: getCategoryColor(tool.category)
                  }}>
                    {tool.category || 'Non classé'}
                  </span>
                </td>
                <td style={tdStyle}>
                  {tool.fileUrl ? (
                    <div style={{display: 'flex', alignItems: 'center', gap: '4px'}}>
                       <span className="material-symbols-outlined" style={{fontSize: '16px'}}>link</span>
                       {tool.fileFormat || 'Lien externe'} ({tool.fileSize || 'N/A'})
                    </div>
                  ) : (
                    <span style={{color: 'var(--md-sys-color-outline)'}}>Contenu texte enrichi</span>
                  )}
                </td>
                <td style={tdStyle}>{tool.downloadCount || 0}</td>
                <td style={tdStyle}>{formatDate(tool.publishedAt)}</td>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button 
                      onClick={(e) => { e.stopPropagation(); navigate(`/tools/${tool.id}`); }}
                      style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        color: 'var(--md-sys-color-primary)'
                      }}
                      title="Modifier"
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>edit</span>
                    </button>
                    <button 
                      onClick={(e) => handleDelete(e, tool.id!)}
                      style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        color: 'var(--md-sys-color-error)'
                      }}
                      title="Supprimer"
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>delete</span>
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

export default ToolsList;
