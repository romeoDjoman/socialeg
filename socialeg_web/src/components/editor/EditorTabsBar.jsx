import React from 'react';
import { X, FileCode } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function EditorTabsBar() {
  const { openFiles, activeFileId, setActiveFileId, closeFile } = useApp();

  return (
    <div className="editor-tabs-bar">
      <div className="editor-tabs-scroll">
        {openFiles.map(file => (
          <div
            key={file.id}
            className={`editor-tab-item ${activeFileId === file.id ? 'active' : ''}`}
            onClick={() => setActiveFileId(file.id)}
          >
            <FileCode size={14} className="tab-file-icon" />
            <span className="tab-file-name">{file.name}</span>
            <button
              className="tab-close-btn"
              onClick={(e) => {
                e.stopPropagation();
                closeFile(file.id);
              }}
              title="Fermer"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
