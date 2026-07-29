import React from 'react';
import { useApp } from '../../context/AppContext';
import ToggleSwitch from '../ui/ToggleSwitch';
import SelectDropdown from '../ui/SelectDropdown';

const ThemeSettings = () => {
  const { theme, setTheme, settings, updateSetting } = useApp();

  return (
    <div className="view-scroll-container">
      <div className="page-header">
        <h1 className="page-title">Thème</h1>
      </div>

      <div className="settings-section-header">Thème</div>

      {/* 3 Theme Selector Cards */}
      <div className="theme-options-grid">
        <div
          className={`theme-card-option ${theme === 'system' ? 'selected' : ''}`}
          onClick={() => setTheme('system')}
        >
          <div className="theme-preview-box system-preview">
            <div className="preview-split-left"></div>
            <div className="preview-split-right"></div>
          </div>
          <span className="theme-label">Système</span>
        </div>

        <div
          className={`theme-card-option ${theme === 'light' ? 'selected' : ''}`}
          onClick={() => setTheme('light')}
        >
          <div className="theme-preview-box light-preview">
            <div className="preview-line-title"></div>
            <div className="preview-line-body"></div>
            <div className="preview-line-body short"></div>
          </div>
          <span className="theme-label">Clair</span>
        </div>

        <div
          className={`theme-card-option ${theme === 'dark' ? 'selected' : ''}`}
          onClick={() => setTheme('dark')}
        >
          <div className="theme-preview-box dark-preview">
            <div className="preview-line-title"></div>
            <div className="preview-line-body"></div>
            <div className="preview-line-body short"></div>
          </div>
          <span className="theme-label">Sombre</span>
        </div>
      </div>

      {/* Code Preview Box */}
      <div className="code-diff-container">
        <div className="code-diff-col del-col">
          <div className="code-diff-line"><span className="num">1</span> <span className="kw">const</span> themePreview: <span className="type">ThemeConfig</span> = &#123;</div>
          <div className="code-diff-line diff-del"><span className="num">2</span>   surface: <span className="str">"sidebar"</span>,</div>
          <div className="code-diff-line diff-del"><span className="num">3</span>   accent: <span className="str">"#2563eb"</span>,</div>
          <div className="code-diff-line diff-del"><span className="num">4</span>   contrast: <span className="num-val">42</span>,</div>
          <div className="code-diff-line"><span className="num">5</span> &#125;;</div>
        </div>

        <div className="code-diff-col add-col">
          <div className="code-diff-line"><span className="num">1</span> <span className="kw">const</span> themePreview: <span className="type">ThemeConfig</span> = &#123;</div>
          <div className="code-diff-line diff-add"><span className="num">2</span>   surface: <span className="str">"sidebar-elevated"</span>,</div>
          <div className="code-diff-line diff-add"><span className="num">3</span>   accent: <span className="str">"#0ea5e9"</span>,</div>
          <div className="code-diff-line diff-add"><span className="num">4</span>   contrast: <span className="num-val">68</span>,</div>
          <div className="code-diff-line"><span className="num">5</span> &#125;;</div>
        </div>
      </div>

      {/* Custom Theme Card */}
      <div className="settings-card">
        <div className="settings-item" style={{ backgroundColor: 'var(--bg-card-subtle)' }}>
          <span className="settings-item-title" style={{ fontSize: '13px' }}>Mode clair</span>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button className="btn-secondary" style={{ fontSize: '12px', padding: '4px 10px' }}>Importer</button>
            <button className="btn-secondary" style={{ fontSize: '12px', padding: '4px 10px' }}>Copier le thème</button>
            <SelectDropdown value="Codex" options={['Codex', 'Monokai', 'Solarized', 'Dracula']} />
          </div>
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Accentuation</div>
          </div>
          <div className="color-swatch-btn" style={{ backgroundColor: settings.accentColor }}>
            {settings.accentColor}
          </div>
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Arrière-plan</div>
          </div>
          <div className="color-swatch-btn color-light" style={{ backgroundColor: settings.backgroundColor }}>
            {settings.backgroundColor}
          </div>
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Avant-plan</div>
          </div>
          <div className="color-swatch-btn color-dark" style={{ backgroundColor: settings.foregroundColor }}>
            {settings.foregroundColor}
          </div>
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Police de l'interface utilisateur</div>
          </div>
          <input
            type="text"
            className="text-input-field"
            value={settings.uiFont}
            onChange={(e) => updateSetting('uiFont', e.target.value)}
          />
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Police de code</div>
          </div>
          <input
            type="text"
            className="text-input-field"
            value={settings.codeFont}
            onChange={(e) => updateSetting('codeFont', e.target.value)}
          />
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Barre latérale translucide</div>
          </div>
          <ToggleSwitch
            checked={settings.translucentSidebar}
            onChange={(val) => updateSetting('translucentSidebar', val)}
          />
        </div>

        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Contraste</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <input
              type="range"
              min="0"
              max="100"
              value={settings.contrast}
              onChange={(e) => updateSetting('contrast', Number(e.target.value))}
              style={{ width: '140px', accentColor: 'var(--accent-color)' }}
            />
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{settings.contrast}</span>
          </div>
        </div>
      </div>

      {/* Section Préférences */}
      <div className="settings-section-header">Préférences</div>
      <div className="settings-card">
        <div className="settings-item">
          <div className="settings-item-info">
            <div className="settings-item-title">Utiliser les curseurs du pointeur</div>
            <div className="settings-item-desc">Transformer le curseur en pointeur lors du survol d'éléments interactifs</div>
          </div>
          <ToggleSwitch
            checked={settings.pointerCursors}
            onChange={(val) => updateSetting('pointerCursors', val)}
          />
        </div>
      </div>
    </div>
  );
};

export default ThemeSettings;
