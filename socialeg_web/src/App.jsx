import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import WorkspaceApp from './WorkspaceApp';
import LandingPage from './components/pages/LandingPage';
import LoginPage from './components/pages/LoginPage';

export default function App() {
  const isElectron = navigator.userAgent.toLowerCase().indexOf('electron') > -1;

  if (isElectron) {
    // Mode Electron : Enveloppé dans BrowserRouter pour supporter Link et navigation sans crash
    return (
      <BrowserRouter>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
          {/* TitleBar custom pour macOS/Windows en mode Electron */}
          <div 
            className="electron-titlebar"
            style={{ 
              height: '28px', 
              WebkitAppRegion: 'drag', 
              backgroundColor: 'var(--vscode-titleBar-activeBackground, #333)', 
              color: 'var(--vscode-titleBar-activeForeground, #ccc)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              fontSize: '12px',
              flexShrink: 0
            }}
          >
            Socialeg Workspace
          </div>
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <WorkspaceApp />
          </div>
        </div>
      </BrowserRouter>
    );
  }


  // Mode Web : Utilise le routeur (TitleBar native du navigateur)
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/app" element={<WorkspaceApp />} />
      </Routes>
    </BrowserRouter>
  );
}
