import React from 'react';
import { ChevronDown, FileCode, FileText, FolderOpen, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function FileExplorerSidebar() {
  const { openFiles, activeFileId, setActiveFileId, sidebarWidth } = useApp();

  return (
    <div className="explorer-sidebar" style={{ width: `${sidebarWidth}px`, minWidth: `${sidebarWidth}px` }}>
      <div className="explorer-header">
        <span className="explorer-title">EXPLORATEUR</span>
        <div className="explorer-actions">
          <button className="icon-button" title="Nouveau fichier"><Plus size={14} /></button>
        </div>
      </div>

      <div className="explorer-tree">
        <div className="tree-folder-group">
          <div className="tree-node folder">
            <ChevronDown size={14} />
            <FolderOpen size={15} className="folder-icon" />
            <span>src</span>
          </div>

          <div className="tree-children">
            {openFiles.map(file => (
              <div
                key={file.id}
                className={`tree-node file ${activeFileId === file.id ? 'active' : ''}`}
                onClick={() => setActiveFileId(file.id)}
              >
                <FileCode size={14} className="file-icon" />
                <span>{file.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="tree-node file">
          <FileText size={14} className="file-icon" />
          <span>index.html</span>
        </div>

        <div className="tree-node file">
          <FileCode size={14} className="file-icon" />
          <span>vite.config.js</span>
        </div>
      </div>
    </div>
  );
}
