import React, { useState } from 'react';
import { ChevronDown, ChevronRight, FolderOpen, FileText, ListTree, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function LegalTreeRightSidebar() {
  const { openArticles, activeArticleId, setActiveArticleId, rightSidebarWidth } = useApp();
  const [isOpen, setIsOpen] = useState(true);

  // Find active document open in tabs
  const activeArticle = openArticles.find(a => a.id === activeArticleId) || openArticles[0];

  if (!activeArticle) return null;

  if (!isOpen) {
    return (
      <div style={{ position: 'absolute', right: '12px', top: '12px', zIndex: 20 }}>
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

  const treeNodes = activeArticle.treeNodes || [
    {
      title: activeArticle.name,
      children: [
        { title: activeArticle.section || 'Dispositions générales' }
      ]
    }
  ];

  return (
    <div
      className="right-tree-sidebar"
      style={{
        width: `${rightSidebarWidth}px`,
        minWidth: `${rightSidebarWidth}px`,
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', overflow: 'hidden' }}>
          <ListTree size={15} color="var(--accent-color)" style={{ flexShrink: 0 }} />
          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '0.4px', textTransform: 'uppercase', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            ARBORESCENCE DU TEXTE
          </span>
        </div>
        <button className="icon-button" onClick={() => setIsOpen(false)} title="Réduire le panneau">
          <X size={14} />
        </button>
      </div>

      {/* Titre du document actuellement actif dans les onglets */}
      <div style={{ padding: '8px 12px', backgroundColor: 'var(--bg-card-subtle)', borderBottom: '1px solid var(--border-color-subtle)' }}>
        <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--accent-color)', textTransform: 'uppercase', display: 'block' }}>
          {activeArticle.code}
        </span>
        <h4 style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {activeArticle.name}
        </h4>
      </div>

      {/* Affichage de l'arborescence exclusive du document sélectionné */}
      <div className="explorer-tree" style={{ padding: '10px 8px', overflowY: 'auto', flex: 1 }}>
        {treeNodes.map((node, idx) => (
          <div key={idx} className="tree-folder-group" style={{ marginBottom: '12px' }}>
            <div className="tree-node folder" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
              <ChevronDown size={14} />
              <FolderOpen size={14} className="folder-icon" color="var(--accent-color)" />
              <span>{node.title}</span>
            </div>

            {node.children && (
              <div className="tree-children" style={{ paddingLeft: '14px' }}>
                {node.children.map((child, cIdx) => (
                  <div key={cIdx} style={{ marginBottom: '4px' }}>
                    <div className="tree-node folder" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                      {child.children ? <ChevronDown size={12} /> : <FileText size={12} color="var(--accent-color)" />}
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{child.title}</span>
                    </div>
                    {child.children && (
                      <div style={{ paddingLeft: '12px', marginTop: '2px' }}>
                        {child.children.map((sub, sIdx) => (
                          <div key={sIdx} className="tree-node file active" style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text-primary)', padding: '3px 6px', borderRadius: '4px', backgroundColor: 'var(--bg-sidebar-active)' }}>
                            <FileText size={11} color="var(--accent-color)" />
                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{sub.title}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
