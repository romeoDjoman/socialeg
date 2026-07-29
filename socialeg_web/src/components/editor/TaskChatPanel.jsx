import React, { useState } from 'react';
import { Send, Sparkles, Code, CheckCircle, Terminal, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function TaskChatPanel() {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'assistant',
      text: "Bonjour ! Je suis l'agent IA Codex. Comment puis-je vous aider sur votre projet d'application aujourd'hui ?",
      timestamp: '01:42'
    },
    {
      id: 2,
      sender: 'user',
      text: "Connexte toi au fork de vscode et génère une interface EXACTEMENT PAREIL UI UX",
      timestamp: '01:44'
    },
    {
      id: 3,
      sender: 'assistant',
      text: "Compris ! Je génère l'interface complète de l'éditeur type VS Code / Codex (Barre d'activité, Explorateur de fichiers, Éditeur de code avec numérotation des lignes, Terminal interactif et barre de statut).",
      timestamp: '01:45',
      codeSnippet: `// VS Code / Codex IDE Layout Engine
import React from 'react';
import ActivityBar from './ActivityBar';
import CodeEditorView from './CodeEditorView';

export default function CodexIDE() {
  return (
    <div className="vscode-ide-workspace">
      <ActivityBar />
      <CodeEditorView />
    </div>
  );
}`
    }
  ]);

  const handleSend = () => {
    if (!prompt.trim()) return;
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: prompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    const botReply = {
      id: Date.now() + 1,
      sender: 'assistant',
      text: `Analyse et exécution de la demande: "${prompt}". Les fichiers de l'application ont été mis à jour avec succès.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg, botReply]);
    setPrompt('');
  };

  return (
    <div className="task-chat-panel">
      <div className="task-panel-header">
        <div className="task-panel-title">
          <Sparkles size={16} className="sparkles-icon" />
          <span>Agent Codex - Tâche active</span>
        </div>
        <button className="icon-button" title="Nouvelle session"><RefreshCw size={14} /></button>
      </div>

      <div className="task-messages-scroll">
        {messages.map(msg => (
          <div key={msg.id} className={`task-message-item ${msg.sender}`}>
            <div className="message-header-row">
              <span className="sender-label">{msg.sender === 'assistant' ? 'Codex IA' : 'Vous'}</span>
              <span className="timestamp">{msg.timestamp}</span>
            </div>
            <div className="message-text">{msg.text}</div>
            {msg.codeSnippet && (
              <pre className="message-code-preview">
                <code>{msg.codeSnippet}</code>
              </pre>
            )}
          </div>
        ))}
      </div>

      <div className="task-prompt-input-box">
        <textarea
          className="prompt-textarea"
          placeholder="Décrivez les modifications ou générez du code avec Codex..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
              handleSend();
            }
          }}
        />
        <div className="prompt-actions-bar">
          <span className="shortcut-hint">⌘ + Enter pour envoyer</span>
          <button className="btn-send-task" onClick={handleSend}>
            <Send size={14} />
            <span>Envoyer</span>
          </button>
        </div>
      </div>
    </div>
  );
}
