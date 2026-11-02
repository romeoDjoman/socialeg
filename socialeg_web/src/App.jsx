import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import WorkspaceShell from './components/layout/WorkspaceShell';
import WorkspaceApp from './WorkspaceApp';
import LandingPage from './components/pages/LandingPage';
import LoginPage from './components/pages/LoginPage';

export default function App() {
  const isElectron = navigator.userAgent.toLowerCase().indexOf('electron') > -1;

  if (isElectron) {
    return (
      <BrowserRouter>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', overflow: 'hidden' }}>
          <div 
            className="electron-titlebar"
            style={{ 
              height: '28px', 
              WebkitAppRegion: 'drag', 
              backgroundColor: '#0A0A0C', 
              color: '#8A8A93', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              fontSize: '12px',
              flexShrink: 0,
              borderBottom: '1px solid #232328'
            }}
          >
            Socialeg Workspace
          </div>
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <WorkspaceShell />
          </div>
        </div>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WorkspaceShell />} />
        <Route path="/workspace" element={<WorkspaceShell />} />
        <Route path="/app" element={<WorkspaceShell />} />
        <Route path="/legacy-workspace" element={<WorkspaceApp />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
}
