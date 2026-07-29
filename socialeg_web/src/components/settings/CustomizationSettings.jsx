import React from 'react';
import { useApp } from '../../context/AppContext';
import ToggleSwitch from '../ui/ToggleSwitch';
import SelectDropdown from '../ui/SelectDropdown';
import { AlertCircle } from 'lucide-react';

const CustomizationSettings = () => {
  const { settings, updateSetting } = useApp();

  return (
    <div className="view-scroll-container">
      <div className="page-header">
        <h1 className="page-title">Personnalisation</h1>
      </div>

      {/* Warning Banner */}
      <div className="customization-warning-banner">
        <AlertCircle size={18} className="warning-icon" />
        <span>
          Les paramètres de personnalisation ne sont pas pris en charge par tous les modèles. Le ton de Codex peut être personnalisé à partir des Instructions personnalisées.
        </span>
      </div>

      {/* Personnalité Card */}
      <div className="settings-card">
        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Personnalité</div>
            <div className="settings-item-desc">Choisissez un ton par défaut pour les réponses de ChatGPT</div>
          </div>
          <SelectDropdown
            value={settings.personality}
            onChange={(val) => updateSetting('personality', val)}
            options={['Amical', 'Professionnel', 'Concis', 'Créatif']}
          />
        </div>
      </div>

      {/* Instructions personnalisées */}
      <div className="settings-card" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <div className="settings-item-title">Instructions personnalisées</div>
          <button className="btn-secondary" disabled style={{ opacity: 0.5 }}>Enregistrer</button>
        </div>
        <div className="settings-item-desc" style={{ marginBottom: '16px' }}>
          Donnez à ChatGPT des instructions et un contexte supplémentaires pour toutes les tâches sur cet hôte. <a href="#learn" className="link-text">En savoir plus</a>
        </div>
        <textarea
          className="textarea-input"
          placeholder="Ajoutez vos instructions personnalisées..."
          rows={6}
          value={settings.customInstructions}
          onChange={(e) => updateSetting('customInstructions', e.target.value)}
        ></textarea>
      </div>

      {/* Mémoire Section */}
      <div className="settings-section-header">Mémoire</div>
      <div className="settings-card">
        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Activer les souvenirs</div>
            <div className="settings-item-desc">Créez de nouveaux souvenirs à partir des tâches et réutilisez-les dans de nouvelles tâches</div>
          </div>
          <ToggleSwitch
            checked={settings.enableMemories}
            onChange={(val) => updateSetting('enableMemories', val)}
          />
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Autoriser la génération de mémoire à partir de tâches assistées par des outils</div>
            <div className="settings-item-desc">Générer une mémoire à partir des tâches ayant utilisé les outils MCP ou la recherche web</div>
          </div>
          <ToggleSwitch
            checked={settings.toolMemoryGeneration}
            onChange={(val) => updateSetting('toolMemoryGeneration', val)}
          />
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Réinitialiser les mémoires</div>
            <div className="settings-item-desc">Supprimez toute la mémoire de ChatGPT</div>
          </div>
          <button className="btn-danger">Réinitialiser</button>
        </div>
      </div>
    </div>
  );
};

export default CustomizationSettings;
