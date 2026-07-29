import React from 'react';
import { useApp } from '../../context/AppContext';
import ToggleSwitch from '../ui/ToggleSwitch';
import SelectDropdown from '../ui/SelectDropdown';
import { Edit2, Plus, Trash2 } from 'lucide-react';

const VoiceSettings = () => {
  const { settings, updateSetting } = useApp();

  const handleAddDictation = () => {
    const word = prompt('Entrez un mot ou une expression à reconnaître :');
    if (word) {
      updateSetting('dictationDictionary', [...settings.dictationDictionary, word]);
    }
  };

  const handleRemoveDictation = (index) => {
    const updated = settings.dictationDictionary.filter((_, i) => i !== index);
    updateSetting('dictationDictionary', updated);
  };

  return (
    <div className="view-scroll-container">
      <div className="page-header">
        <h1 className="page-title">Mode vocal</h1>
      </div>

      {/* General Section */}
      <div className="settings-section-header">General</div>
      <div className="settings-card">
        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Microphone</div>
            <div className="settings-item-desc">Utilisé pour la dictée</div>
          </div>
          <SelectDropdown
            value={settings.microphone}
            onChange={(val) => updateSetting('microphone', val)}
            options={[
              'Paramètre par défaut du système',
              'Microphone MacBook Pro',
              'Microphone externe USB'
            ]}
          />
        </div>
      </div>

      {/* Voice chat Section */}
      <div className="settings-section-header">Voice chat</div>
      <div className="settings-card">
        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Voice</div>
            <div className="settings-item-desc">Choose the voice Codex uses for new voice chats</div>
          </div>
          <div className="voice-pill">
            <span className="blue-dot"></span>
            <span>{settings.voice}</span>
          </div>
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Voice chat hotkey</div>
            <div className="settings-item-desc">Start voice chat from anywhere on desktop</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
            <span>Off</span>
            <Edit2 size={14} style={{ cursor: 'pointer' }} />
          </div>
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Screen context</div>
            <div className="settings-item-desc">
              Let Codex inspect the foreground app when you refer to what's on screen. macOS asks for access the first time Codex needs it
            </div>
          </div>
          <ToggleSwitch
            checked={settings.screenContext}
            onChange={(val) => updateSetting('screenContext', val)}
          />
        </div>
      </div>

      {/* Dictée Section */}
      <div className="settings-section-header">Dictée</div>
      <div className="settings-card">
        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Raccourci « Appui prolongé pour dicter »</div>
            <div className="settings-item-desc">Appuyer longuement sur le bureau pour dicter à l'emplacement du curseur</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
            <span>Désactivé</span>
            <Edit2 size={14} style={{ cursor: 'pointer' }} />
          </div>
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Raccourci pour activer/désactiver la dictée</div>
            <div className="settings-item-desc">Appuyer une fois sur le bureau pour dicter, appuyer à nouveau pour arrêter</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
            <span>Désactivé</span>
            <Edit2 size={14} style={{ cursor: 'pointer' }} />
          </div>
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Garder la barre de dictée visible</div>
            <div className="settings-item-desc">Afficher un petit rappel du raccourci si la dictée ne s'enregistre pas</div>
          </div>
          <ToggleSwitch
            checked={settings.keepDictationBarVisible}
            onChange={(val) => updateSetting('keepDictationBarVisible', val)}
          />
        </div>

        {/* Dictionnaire de dictée */}
        <div className="settings-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '12px' }}>
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="settings-item-title">Dictionnaire de dictée</div>
              <div className="settings-item-desc">Indiquer les mots ou expressions que la dictée doit reconnaître</div>
            </div>
            <button className="btn-secondary" onClick={handleAddDictation} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Plus size={14} />
              <span>Ajouter une entrée</span>
            </button>
          </div>

          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {settings.dictationDictionary.map((entry, idx) => (
              <div key={idx} className="dictation-entry-row">
                <input type="text" className="text-input-field" value={entry} readOnly />
                <button className="icon-button" onClick={() => handleRemoveDictation(idx)}>
                  <Trash2 size={15} style={{ color: 'var(--text-muted)' }} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Dictées récentes */}
        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Dictées récentes</div>
            <div className="settings-item-desc">Récupérer ici le texte de vos dictées récentes s'il ne s'insère pas là où il aurait dû</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceSettings;
