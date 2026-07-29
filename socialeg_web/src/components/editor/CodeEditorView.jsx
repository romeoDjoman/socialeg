import React from 'react';
import { ChevronRight, Play, Split } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import EditorTabsBar from './EditorTabsBar';

export default function CodeEditorView() {
  const { openFiles, activeFileId, updateFileContent } = useApp();

  const activeFile = openFiles.find(f => f.id === activeFileId) || openFiles[0];
  const lines = activeFile ? activeFile.content.split('\n') : [];

  return (
    <div className="code-editor-container">
      <EditorTabsBar />

      <div className="breadcrumbs-bar">
        <span className="crumb-root">socialeg_web</span>
        <ChevronRight size={12} className="crumb-sep" />
        <span className="crumb-path">{activeFile?.path}</span>

        <div className="editor-header-actions">
          <button className="icon-button" title="Scinder l'éditeur"><Split size={14} /></button>
          <button className="icon-button" title="Exécuter"><Play size={14} /></button>
        </div>
      </div>

      <div className="editor-main-body">
        <div className="line-numbers-column">
          {lines.map((_, idx) => (
            <div key={idx} className="line-number">{idx + 1}</div>
          ))}
        </div>

        <div className="editor-code-area">
          <textarea
            className="code-textarea"
            value={activeFile?.content || ''}
            onChange={(e) => activeFile && updateFileContent(activeFile.id, e.target.value)}
            spellCheck="false"
          />
        </div>
      </div>
    </div>
  );
}
