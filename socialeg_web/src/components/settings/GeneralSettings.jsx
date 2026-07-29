import React from 'react';
import { useApp } from '../../context/AppContext';
import ToggleSwitch from '../ui/ToggleSwitch';
import SelectDropdown from '../ui/SelectDropdown';

const GeneralSettings = () => {
  const { settings, updateSetting } = useApp();

  return (
    <div className="view-scroll-container">
      <div className="page-header">
        <h1 className="page-title">Général</h1>
      </div>

      {/* Section Autorisations */}
      <div className="settings-section-header">Autorisations</div>
      <div className="settings-card">
        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Autorisations par défaut</div>
            <div className="settings-item-desc">
              Par défaut, ChatGPT peut lire et modifier les fichiers de son espace de travail. Il peut demander un accès supplémentaire si nécessaire
            </div>
          </div>
          <ToggleSwitch
            checked={settings.defaultPermissions}
            onChange={(val) => updateSetting('defaultPermissions', val)}
          />
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Approbation automatique</div>
            <div className="settings-item-desc">
              ChatGPT s'exécute et modifier des fichiers dans son espace de travail. ChatGPT examine automatiquement les demandes d'accès supplémentaires. L'examen automatique peut faire des erreurs. <a href="#learn" className="link-text">En savoir plus</a> sur les risques accrus.
            </div>
          </div>
          <ToggleSwitch
            checked={settings.autoApprove}
            onChange={(val) => updateSetting('autoApprove', val)}
          />
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Accès complet</div>
            <div className="settings-item-desc">
              Lorsque ChatGPT s'exécute avec Accès complet, il peut modifier n'importe quel fichier sur votre ordinateur et exécuter des commandes avec accès au réseau, sans votre approbation. <a href="#learn" className="link-text">En savoir plus</a> sur les risques accrus.
            </div>
          </div>
          <ToggleSwitch
            checked={settings.fullAccess}
            onChange={(val) => updateSetting('fullAccess', val)}
          />
        </div>
      </div>

      {/* Section Général */}
      <div className="settings-section-header">Général</div>
      <div className="settings-card">
        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Destination d'ouverture des fichiers par défaut</div>
            <div className="settings-item-desc">Logiciel d'ouverture par défaut des fichiers et dossiers</div>
          </div>
          <SelectDropdown
            value={settings.defaultEditor}
            onChange={(val) => updateSetting('defaultEditor', val)}
            options={['VS Code', 'Cursor', 'Xcode', 'Sublime Text', 'Finder']}
          />
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Langue</div>
            <div className="settings-item-desc">Langue pour l'interface utilisateur de l'application</div>
          </div>
          <SelectDropdown
            value={settings.language}
            onChange={(val) => updateSetting('language', val)}
            options={['français', 'English', 'Español', 'Deutsch']}
          />
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Afficher dans la barre des menus</div>
            <div className="settings-item-desc">Conserver ChatGPT dans la barre de menu macOS lorsque la fenêtre principale est fermée</div>
          </div>
          <ToggleSwitch
            checked={settings.showInMenuBar}
            onChange={(val) => updateSetting('showInMenuBar', val)}
          />
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Panneau inférieur</div>
            <div className="settings-item-desc">Afficher le bouton du panneau inférieur dans l'en-tête de l'application</div>
          </div>
          <ToggleSwitch
            checked={settings.showBottomPanel}
            onChange={(val) => updateSetting('showBottomPanel', val)}
          />
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Empêcher la mise en veille pendant l'exécution</div>
            <div className="settings-item-desc">Empêchez la mise en veille de votre ordinateur pendant que ChatGPT exécute une tâche</div>
          </div>
          <ToggleSwitch
            checked={settings.preventSleep}
            onChange={(val) => updateSetting('preventSleep', val)}
          />
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Importez votre travail à partir d'autres applications d'IA</div>
            <div className="settings-item-desc">Importez votre configuration, vos projets et vos discussions récentes</div>
          </div>
          <button className="btn-secondary">Importer</button>
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Licences open source</div>
            <div className="settings-item-desc">Afficher les notifications de tiers concernant les dépendances incluses</div>
          </div>
          <button className="btn-secondary">Afficher</button>
        </div>
      </div>
    </div>
  );
};

export default GeneralSettings;
