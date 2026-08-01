import React, { useState } from 'react';
import { ChevronDown, FolderOpen, FileText, ListTree, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useDocumentStore } from '../../store/useDocumentStore';

export default function LegalTreeRightSidebar() {
  const { openArticles, activeArticleId, rightSidebarWidth, activeSectionId, scrollToSection } = useApp();
  const [isOpen, setIsOpen] = useState(true);
  const { documentNodes, currentDocument } = useDocumentStore();

  // Single Source of Truth: Document de Niveau 2 actif dans les onglets
  const activeDoc = currentDocument || openArticles.find(a => a.id === activeArticleId) || openArticles[0];

  if (!activeDoc) return null;

  if (!isOpen) {
    return (
      <div style={{ position: 'absolute', right: '12px', top: '12px', zIndex: 20 }}>
        <button
          className="profile-top-btn"
          onClick={() => setIsOpen(true)}
          title="Afficher le Sommaire (TOC) du texte"
          style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
        >
          <ListTree size={14} color="var(--accent-color)" />
          <span>Sommaire TOC</span>
        </button>
      </div>
    );
  }

  const treeNodes = (documentNodes && documentNodes.length > 0) ? documentNodes : (activeDoc.treeNodes || [
    {
      title: activeDoc.title || activeDoc.name,
      children: [
        { title: 'Dispositions générales', sectionId: 'sec-intro' }
      ]
    }
  ]);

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
            SOMMAIRE DU DOCUMENT
          </span>
        </div>
        <button className="icon-button" onClick={() => setIsOpen(false)} title="Réduire le sommaire">
          <X size={14} />
        </button>
      </div>

      {/* Titre du document de Niveau 2 actuellement ouvert */}
      <div style={{ padding: '8px 12px', backgroundColor: 'var(--bg-card-subtle)', borderBottom: '1px solid var(--border-color-subtle)' }}>
        <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--accent-color)', textTransform: 'uppercase', display: 'block' }}>
          {activeDoc.code || activeDoc.category}
        </span>
        <h4 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {activeDoc.title || activeDoc.name}
        </h4>
      </div>

      {/* Table of Contents (TOC) interactif du document Niveau 2 */}
      <div className="explorer-tree" style={{ padding: '10px 8px', overflowY: 'auto', flex: 1 }}>
        {treeNodes.map((node, idx) => (
          <div key={idx} className="tree-folder-group" style={{ marginBottom: '12px' }}>
            <div
              className="tree-node folder"
              onClick={() => node.sectionId && scrollToSection(node.sectionId)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12px',
                fontWeight: 600,
                color: activeSectionId === node.sectionId ? 'var(--accent-color)' : 'var(--text-primary)',
                marginBottom: '4px',
                cursor: 'pointer'
              }}
            >
              <ChevronDown size={14} />
              <FolderOpen size={14} className="folder-icon" color="var(--accent-color)" />
              <span>{node.title}</span>
            </div>

            {node.children && (
              <div className="tree-children" style={{ paddingLeft: '14px' }}>
                {node.children.map((child, cIdx) => {
                  const isSecActive = activeSectionId === child.sectionId;
                  return (
                    <div key={cIdx} style={{ marginBottom: '4px' }}>
                      <div
                        className="tree-node file"
                        onClick={() => child.sectionId && scrollToSection(child.sectionId)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '11.5px',
                          fontWeight: isSecActive ? 600 : 400,
                          color: isSecActive ? 'var(--accent-color)' : 'var(--text-secondary)',
                          padding: '3px 6px',
                          borderRadius: '4px',
                          backgroundColor: isSecActive ? 'var(--accent-light)' : 'transparent',
                          cursor: 'pointer'
                        }}
                      >
                        {child.children ? <ChevronDown size={12} /> : <FileText size={12} color="var(--accent-color)" />}
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{child.title}</span>
                      </div>

                      {child.children && (
                        <div style={{ paddingLeft: '12px', marginTop: '2px' }}>
                          {child.children.map((sub, sIdx) => {
                            const isSubActive = activeSectionId === sub.sectionId;
                            return (
                              <div
                                key={sIdx}
                                className="tree-node file"
                                onClick={() => sub.sectionId && scrollToSection(sub.sectionId)}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                  fontSize: '11px',
                                  fontWeight: isSubActive ? 600 : 400,
                                  color: isSubActive ? 'var(--accent-color)' : 'var(--text-primary)',
                                  padding: '3px 6px',
                                  borderRadius: '4px',
                                  backgroundColor: isSubActive ? 'var(--accent-light)' : 'transparent',
                                  cursor: 'pointer'
                                }}
                              >
                                <FileText size={11} color="var(--accent-color)" />
                                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{sub.title}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
