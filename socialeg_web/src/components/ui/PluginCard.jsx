import React from 'react';

const PluginCard = ({ id, name, description, icon, isInstalled, onToggleInstall }) => {
  return (
    <div className="plugin-card">
      <div className="plugin-card-left">
        <div className="plugin-card-icon">{icon}</div>
        <div className="plugin-card-content">
          <div className="plugin-card-name">{name}</div>
          <div className="plugin-card-desc">{description}</div>
        </div>
      </div>
      <div className="plugin-card-right">
        {onToggleInstall ? (
          <button
            className={`btn-plugin-install ${isInstalled ? 'installed' : ''}`}
            onClick={() => onToggleInstall(id)}
          >
            {isInstalled ? 'Désinstaller' : 'Installer'}
          </button>
        ) : (
          <button className="plugin-options-btn">•••</button>
        )}
      </div>
    </div>
  );
};

export default PluginCard;
