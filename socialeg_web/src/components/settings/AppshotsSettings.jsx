import React from 'react';
import { useApp } from '../../context/AppContext';
import ToggleSwitch from '../ui/ToggleSwitch';
import SelectDropdown from '../ui/SelectDropdown';
import { Camera } from 'lucide-react';

const AppshotsSettings = () => {
  const { settings, updateSetting } = useApp();

  return (
    <div className="view-scroll-container">
      <div className="page-header">
        <h1 className="page-title">Appshots</h1>
      </div>

      {/* Top Banner */}
      <div className="appshot-banner-card">
        <div className="appshot-icon-box">
          <Camera size={20} color="#339CFF" />
        </div>
        <div className="appshot-banner-text">
          <div className="banner-title">Prenez un appshot pour montrer à ChatGPT votre fenêtre au premier plan</div>
          <div className="banner-desc">
            Les appshots incluent le contenu visuel et textuel, y compris celui qui n'est plus visible après défilement.
          </div>
        </div>
      </div>

      {/* Grid with Left Settings & Right Preview */}
      <div className="appshot-content-grid">
        <div className="settings-card" style={{ height: 'fit-content' }}>
          <div className="settings-item">
            <div className="settings-item-info">
              <div className="settings-item-title">Raccourci clavier</div>
              <div className="settings-item-desc">Appuyer simultanément sur les deux touches ⌘</div>
            </div>
            <div className="shortcut-badge">⌘ + ⌘</div>
          </div>

          <div className="settings-item">
            <div className="settings-item-info">
              <div className="settings-item-title">Destination des captures d'application</div>
              <div className="settings-item-desc">Choisir la destination des appshots lorsque le raccourci clavier est utilisé</div>
            </div>
            <SelectDropdown
              value={settings.appshotsDestination}
              onChange={(val) => updateSetting('appshotsDestination', val)}
              options={['Automatique', 'Presse-papier', 'Téléchargements']}
            />
          </div>

          <div className="settings-item">
            <div className="settings-item-info">
              <div className="settings-item-title">Lire un effet sonore</div>
            </div>
            <ToggleSwitch
              checked={settings.appshotsSoundEffect}
              onChange={(val) => updateSetting('appshotsSoundEffect', val)}
            />
          </div>
        </div>

        {/* Right Preview Card */}
        <div className="appshot-preview-container">
          <div className="appshot-mockup-frame">
            <div className="mockup-top-browser">
              <div className="mockup-tab-bar">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
                <span className="url-bar">en.wikipedia.org/wiki/Glass_frog</span>
              </div>
              <div className="mockup-screen-body">
                <div className="mockup-window-split">
                  <div className="mockup-window-left">
                    <div className="line title"></div>
                    <div className="line text"></div>
                    <div className="line text"></div>
                  </div>
                  <div className="mockup-window-right">
                    <div className="image-placeholder">Glass frog - Wikipedia</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mockup-bottom-hands">
              <div className="keyboard-keys-illustration">
                <div className="cmd-key active">⌘</div>
                <div className="cmd-key active">⌘</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppshotsSettings;
