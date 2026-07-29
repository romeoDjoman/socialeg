import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import PluginCard from '../ui/PluginCard';
import {
  Search,
  RotateCw,
  Settings,
  ChevronDown,
  FileText,
  FileSpreadsheet,
  Folder,
  Monitor,
  Sparkles,
  GitBranch,
  Globe,
  SlidersHorizontal,
  Table,
  Presentation,
  BarChart2,
  CheckSquare,
  Box,
  Layers
} from 'lucide-react';

const PluginsView = () => {
  const {
    mainTab,
    setMainTab,
    setCurrentView,
    installedPlugins,
    togglePlugin,
    effectiveTheme
  } = useApp();

  const [search, setSearch] = useState('');
  const [filterTab, setFilterTab] = useState('Public'); // Public, Personnel

  // Featured plugins list
  const featuredPlugins = [
    {
      id: 'computer-use',
      name: 'Computer Use',
      description: 'Control Mac apps from ChatGPT',
      icon: <Monitor size={22} color="#339CFF" />
    },
    {
      id: 'chrome',
      name: 'Chrome',
      description: 'Control Chrome with ChatGPT',
      icon: <Globe size={22} color="#EA4335" />
    },
    {
      id: 'spreadsheets',
      name: 'Spreadsheets',
      description: 'Create and edit spreadsheet files',
      icon: <FileSpreadsheet size={22} color="#34A853" />
    },
    {
      id: 'presentations',
      name: 'Presentations',
      description: 'Create and edit presentations',
      icon: <Presentation size={22} color="#FBBC04" />
    },
    {
      id: 'data-analytics',
      name: 'Data Analytics',
      description: 'Answer product and business questions with data',
      icon: <BarChart2 size={22} color="#339CFF" />
    },
    {
      id: 'github',
      name: 'GitHub',
      description: 'Triage PRs, issues, CI, and publish releases',
      icon: <GitBranch size={22} color={effectiveTheme === 'dark' ? '#FFFFFF' : '#24292E'} />
    }
  ];

  // Productivity plugins list
  const productivityPlugins = [
    {
      id: 'notion',
      name: 'Notion',
      description: 'Notion workflows for specs, docs and tasks',
      icon: <FileText size={22} color={effectiveTheme === 'dark' ? '#FFFFFF' : '#000000'} />
    },
    {
      id: 'linear',
      name: 'Linear',
      description: 'Plan and build products with issue tracking',
      icon: <Layers size={22} color="#5E6AD2" />
    },
    {
      id: 'clickup',
      name: 'ClickUp',
      description: 'Turn Codex into your ClickUp command center',
      icon: <CheckSquare size={22} color="#7B68EE" />
    },
    {
      id: 'dropbox',
      name: 'Dropbox',
      description: 'Access, save and share files directly',
      icon: <Box size={22} color="#0061FF" />
    },
    {
      id: 'asana',
      name: 'Asana',
      description: 'Turn chats into actions and tasks in Asana',
      icon: <Sparkles size={22} color="#F06A6A" />
    }
  ];

  // Installed icons mapping for top row
  const installedIconsMap = {
    'google-docs': <FileText size={18} color="#4285F4" />,
    'pdf': <FileText size={18} color="#EA4335" />,
    'google-sheets': <FileSpreadsheet size={18} color="#34A853" />,
    'drive': <Folder size={18} color="#FBBC04" />,
    'figma': <Layers size={18} color="#A259FF" />,
    'computer-use': <Monitor size={18} color="#339CFF" />,
    'gemini': <Sparkles size={18} color="#4285F4" />,
    'github': <GitBranch size={18} color={effectiveTheme === 'dark' ? '#FFF' : '#000'} />,
    'supabase': <Sparkles size={18} color="#3ECF8E" />,
    'chrome': <Globe size={18} color="#EA4335" />,
    'spreadsheets': <Table size={18} color="#34A853" />,
    'data-analytics': <BarChart2 size={18} color="#339CFF" />,
    'notion': <FileText size={18} color={effectiveTheme === 'dark' ? '#FFF' : '#000'} />,
    'linear': <Layers size={18} color="#5E6AD2" />,
    'clickup': <CheckSquare size={18} color="#7B68EE" />,
    'dropbox': <Box size={18} color="#0061FF" />,
    'asana': <Sparkles size={18} color="#F06A6A" />
  };

  const filterFn = (p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());

  return (
    <div className="main-content-area">
      {/* Top Header Navigation */}
      <div className="main-header-nav">
        <div className="nav-tabs">
          <button
            className={`nav-tab ${mainTab === 'plugins' ? 'active' : ''}`}
            onClick={() => setMainTab('plugins')}
          >
            Plug-in
          </button>
          <button
            className={`nav-tab ${mainTab === 'skills' ? 'active' : ''}`}
            onClick={() => setMainTab('skills')}
          >
            Compétences
          </button>
        </div>

        <div className="header-right-actions">
          <button className="icon-button" title="Rafraîchir">
            <RotateCw size={15} />
          </button>
          <button
            className="icon-button"
            title="Paramètres"
            onClick={() => setCurrentView('settings')}
          >
            <Settings size={15} />
          </button>
          <button className="btn-create">
            <span>Créer</span>
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Page Body Scrollable */}
      <div className="view-scroll-container">
        <div className="page-header">
          <h1 className="page-title">Plug-in</h1>
          <p className="page-subtitle">Utilisez ChatGPT avec vos outils préférés</p>
        </div>

        {/* Large Search Bar */}
        <div className="search-bar-lg">
          <Search size={16} className="search-icon-lg" />
          <input
            type="text"
            className="search-input-lg"
            placeholder="Rechercher des plugins"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Section Installés */}
        <div className="installed-section">
          <div className="installed-header">
            <span className="section-subtitle-title">Installés</span>
            <button className="icon-button" title="Gérer">
              <Settings size={14} />
            </button>
          </div>
          <div className="installed-icons-row">
            {installedPlugins.map((pluginId) => (
              <div key={pluginId} className="installed-icon-bubble" title={pluginId}>
                {installedIconsMap[pluginId] || <Box size={18} color="#339CFF" />}
              </div>
            ))}
          </div>
        </div>

        {/* Filters Row */}
        <div className="plugins-filter-row">
          <div className="filter-tabs">
            <button
              className={`filter-tab ${filterTab === 'Public' ? 'active' : ''}`}
              onClick={() => setFilterTab('Public')}
            >
              Public
            </button>
            <button
              className={`filter-tab ${filterTab === 'Personnel' ? 'active' : ''}`}
              onClick={() => setFilterTab('Personnel')}
            >
              Personnel
            </button>
          </div>
          <button className="icon-button">
            <SlidersHorizontal size={15} />
          </button>
        </div>

        {/* Featured Section */}
        <div className="plugin-category-title">Featured</div>
        <div className="plugin-cards-grid">
          {featuredPlugins.filter(filterFn).map((plugin) => (
            <PluginCard
              key={plugin.id}
              {...plugin}
              isInstalled={installedPlugins.includes(plugin.id)}
              onToggleInstall={togglePlugin}
            />
          ))}
        </div>

        <div className="sub-link-text">
          <span className="badge-finance">📈</span> Voir Investment Banking, Public Equity Investing, et 6 autres plug-in
        </div>

        {/* Productivity Section */}
        <div className="plugin-category-title" style={{ marginTop: '32px' }}>Productivity</div>
        <div className="plugin-cards-grid">
          {productivityPlugins.filter(filterFn).map((plugin) => (
            <PluginCard
              key={plugin.id}
              {...plugin}
              isInstalled={installedPlugins.includes(plugin.id)}
              onToggleInstall={togglePlugin}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PluginsView;
