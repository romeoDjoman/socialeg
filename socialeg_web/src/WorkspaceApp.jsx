import React from 'react';
import { useApp } from './context/AppContext';
import TopNavBar from './components/layout/TopNavBar';
import ActivityBar from './components/layout/ActivityBar';
import MainSidebar from './components/layout/MainSidebar';
import SettingsSidebar from './components/layout/SettingsSidebar';

import NewsSidebar from './components/sidebar/NewsSidebar';
import LegalExplorerSidebar from './components/sidebar/LegalExplorerSidebar';
import RevuesSidebar from './components/sidebar/RevuesSidebar';
import ToolsSidebar from './components/sidebar/ToolsSidebar';
import LexiconSidebar from './components/sidebar/LexiconSidebar';
import BoxSidebar from './components/sidebar/BoxSidebar';
import LegalTreeRightSidebar from './components/sidebar/LegalTreeRightSidebar';
import { SidebarResizeHandle, RightSidebarResizeHandle } from './components/ui/ResizeHandle';

import NewsFeedView from './components/main/NewsFeedView';
import LegalReaderView from './components/main/LegalReaderView';
import RevuesView from './components/main/RevuesView';
import ToolsDashboardView from './components/main/ToolsDashboardView';
import PluginsView from './components/main/PluginsView';
import SkillsView from './components/main/SkillsView';
import TaskChatPanel from './components/editor/TaskChatPanel';

import GeneralSettings from './components/settings/GeneralSettings';
import ProfileSettings from './components/settings/ProfileSettings';
import ThemeSettings from './components/settings/ThemeSettings';
import VoiceSettings from './components/settings/VoiceSettings';
import CustomizationSettings from './components/settings/CustomizationSettings';
import AppshotsSettings from './components/settings/AppshotsSettings';
import PlaceholderSettings from './components/settings/PlaceholderSettings';

export default function WorkspaceApp() {
  const { currentView, activeActivity, mainTab, settingsTab, openArticles, activeArticleId } = useApp();

  const renderMainViewContent = () => {
    switch (activeActivity) {
      case 'news':
        return <NewsFeedView />;
      case 'explorer':
      case 'lexicon':
      case 'box':
        return <LegalReaderView />;
      case 'revues':
        return <RevuesView />;
      case 'tools':
        return <ToolsDashboardView />;
      case 'task':
        return <TaskChatPanel />;
      case 'plugins':
        return mainTab === 'plugins' ? <PluginsView /> : <SkillsView />;
      default:
        return <NewsFeedView />;
    }
  };

  const renderSettingsContent = () => {
    switch (settingsTab) {
      case 'general':
        return <GeneralSettings />;
      case 'profile':
        return <ProfileSettings />;
      case 'theme':
        return <ThemeSettings />;
      case 'voice':
        return <VoiceSettings />;
      case 'customization':
        return <CustomizationSettings />;
      case 'appshots':
        return <AppshotsSettings />;
      default:
        return <PlaceholderSettings tabId={settingsTab} />;
    }
  };

  const renderLeftSidebar = () => {
    if (currentView === 'settings') {
      return <SettingsSidebar />;
    }
    switch (activeActivity) {
      case 'news':
        return <NewsSidebar />;
      case 'explorer':
        return <LegalExplorerSidebar />;
      case 'revues':
        return <RevuesSidebar />;
      case 'tools':
        return <ToolsSidebar />;
      case 'lexicon':
        return <LexiconSidebar />;
      case 'box':
        return <BoxSidebar />;
      default:
        return <MainSidebar />;
    }
  };

  return (
    <div className="vscode-root-layout">
      {/* Top Navbar Revolut Style identique Section 1 */}
      <TopNavBar />

      <div className="vscode-main-body" style={{ backgroundColor: 'var(--bg-app)' }}>
        <div className="vscode-workspace-area" style={{ display: 'flex', flexDirection: 'row', width: '100%', height: '100%' }}>
          <div className="workspace-editor-viewport" style={{ flex: 1, width: '100%', height: '100%' }}>
            {currentView === 'main' ? renderMainViewContent() : renderSettingsContent()}
          </div>

          {/* Panneau latéral droit pour l'arborescence quand un texte de loi est ouvert */}
          {currentView === 'main' && activeActivity === 'explorer' && openArticles.length > 0 && activeArticleId && (
            <>
              <RightSidebarResizeHandle />
              <LegalTreeRightSidebar />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

