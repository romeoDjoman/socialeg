import React from 'react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      backgroundColor: 'var(--vscode-editor-background, #1e1e1e)',
      color: 'var(--vscode-editor-foreground, #cccccc)',
      fontFamily: 'var(--vscode-font-family)'
    }}>
      <h1 style={{ marginBottom: '2rem' }}>Accueil Web Socialeg</h1>
      <Link 
        to="/app" 
        style={{
          padding: '10px 20px',
          backgroundColor: 'var(--accent-color, #339CFF)',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '4px',
          fontWeight: 'bold'
        }}
      >
        Ouvrir l'application Web
      </Link>
    </div>
  );
}
