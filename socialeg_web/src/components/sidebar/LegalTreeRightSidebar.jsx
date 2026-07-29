import React, { useState } from 'react';
import { ChevronDown, ChevronRight, FolderOpen, Folder, FileText, ListTree, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function LegalTreeRightSidebar() {
  const { openArticles, activeArticleId, setActiveArticleId } = useApp();
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) {
    return (
      <div style={{
        position: 'absolute',
        right: '12px',
        top: '12px',
        zIndex: 20
      }}>
        <button
          className="profile-top-btn"
          onClick={() => setIsOpen(true)}
          title="Afficher l'arborescence du texte"
          style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
        >
          <ListTree size={14} color="var(--accent-color)" />
          <span>Arborescence</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className="right-tree-sidebar"
      style={{
        width: '260px',
        minWidth: '260px',
        backgroundColor: 'var(--bg-sidebar)',
        borderLeft: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        userSelect: 'none',
        boxSizing: 'border-box'
      }}
    >
      <div
        className="sidebar-header"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 12px',
          borderBottom: '1px solid var(--border-color)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ListTree size={15} color="var(--accent-color)" />
          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '0.4px', textTransform: 'uppercase' }}>
            ARBORESCENCE DU TEXTE
          </span>
        </div>
        <button className="icon-button" onClick={() => setIsOpen(false)} title="Réduire le panneau">
          <X size={14} />
        </button>
      </div>

      <div className="explorer-tree" style={{ padding: '10px 8px', overflowY: 'auto', flex: 1 }}>
        {/* Dossier Code du Travail */}
        <div className="tree-folder-group" style={{ marginBottom: '12px' }}>
          <div className="tree-node folder" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
            <ChevronDown size={14} />
            <FolderOpen size={15} className="folder-icon" color="#339CFF" />
            <span>Code du Travail</span>
          </div>

          <div className="tree-children" style={{ paddingLeft: '14px' }}>
            <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', margin: '4px 0', fontStyle: 'italic' }}>
              Partie I : Relations de Travail
            </div>
            {openArticles.filter(a => a.code === 'Code du Travail').map(art => (
              <div
                key={art.id}
                className={`tree-node file ${activeArticleId === art.id ? 'active' : ''}`}
                onClick={() => setActiveArticleId(art.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 8px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  backgroundColor: activeArticleId === art.id ? 'var(--bg-sidebar-active)' : 'transparent',
                  color: activeArticleId === art.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                  fontWeight: activeArticleId === art.id ? 600 : 400
                }}
              >
                <FileText size={13} className="file-icon" color={activeArticleId === art.id ? '#339CFF' : 'currentColor'} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{art.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dossier Conventions Collectives */}
        <div className="tree-folder-group" style={{ marginBottom: '12px' }}>
          <div className="tree-node folder" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
            <ChevronDown size={14} />
            <FolderOpen size={15} className="folder-icon" color="#F59E0B" />
            <span>Conventions Collectives</span>
          </div>

          <div className="tree-children" style={{ paddingLeft: '14px' }}>
            {openArticles.filter(a => a.code === 'Conventions Collectives').map(art => (
              <div
                key={art.id}
                className={`tree-node file ${activeArticleId === art.id ? 'active' : ''}`}
                onClick={() => setActiveArticleId(art.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 8px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  backgroundColor: activeArticleId === art.id ? 'var(--bg-sidebar-active)' : 'transparent',
                  color: activeArticleId === art.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                  fontWeight: activeArticleId === art.id ? 600 : 400
                }}
              >
                <FileText size={13} className="file-icon" color={activeArticleId === art.id ? '#339CFF' : 'currentColor'} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{art.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Décrets et Arrêtés */}
        <div className="tree-folder-group">
          <div className="tree-node folder" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', fontWeight: 600, color: 'var(--text-primary)' }}>
            <ChevronRight size={14} />
            <Folder size={15} className="folder-icon" color="#8B5CF6" />
            <span>Décrets & Arrêtés</span>
          </div>
        </div>
      </div>
    </div>
  );
}
