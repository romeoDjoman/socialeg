import React from 'react';
import ActivityHeatmap from '../ui/ActivityHeatmap';
import { Share2, Lock, Edit3, Chrome, Monitor } from 'lucide-react';

const ProfileSettings = () => {
  return (
    <div className="view-scroll-container">
      {/* Top Header Bar */}
      <div className="profile-header-actions">
        <h1 className="page-title">Profil</h1>
        <div className="profile-top-buttons">
          <button className="profile-top-btn">
            <Share2 size={14} />
            <span>Partager</span>
          </button>
          <button className="profile-top-btn">
            <Lock size={14} />
            <span>Privé</span>
          </button>
          <button className="profile-top-btn">
            <Edit3 size={14} />
            <span>Modifier</span>
          </button>
        </div>
      </div>

      {/* User Info Header */}
      <div className="profile-hero">
        <div className="profile-avatar-lg">RD</div>
        <div className="profile-name">Roméo Djoman</div>
        <div className="profile-handle">@claudeatsin · <span className="plan-badge">Free</span></div>
      </div>

      {/* Metric Cards */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-value">3,3 M</div>
          <div className="metric-label">Total des tokens</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">2,5 M</div>
          <div className="metric-label">Pic de tokens</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">45 min 11 s</div>
          <div className="metric-label">Tâche la plus lon...</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">1 jour</div>
          <div className="metric-label">Série en cours</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">1 jour</div>
          <div className="metric-label">Série la plus lon...</div>
        </div>
      </div>

      {/* Activity Heatmap Grid */}
      <ActivityHeatmap />

      {/* Activity Overview and Top Plugins */}
      <div className="profile-details-grid">
        <div className="profile-detail-card">
          <div className="detail-card-title">Aperçu de l'activité</div>
          <div className="detail-row">
            <span className="detail-label">Mode Rapide</span>
            <span className="detail-value text-muted">Non utilisé</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Raisonnement le plus utilisé</span>
            <span className="detail-value">Médium · 94 %</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Compétences explorées</span>
            <span className="detail-value">2</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Total des compétences utilisées</span>
            <span className="detail-value">2</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Total des tâches</span>
            <span className="detail-value">12</span>
          </div>
        </div>

        <div className="profile-detail-card">
          <div className="detail-card-title">Plugins les plus utilisés</div>
          <div className="detail-row">
            <div className="plugin-detail-item">
              <span className="plugin-icon-box chrome-bg">
                <Chrome size={15} color="#4285F4" />
              </span>
              <span className="plugin-name">@chrome</span>
            </div>
            <span className="detail-value">1 exécution</span>
          </div>
          <div className="detail-row">
            <div className="plugin-detail-item">
              <span className="plugin-icon-box computer-bg">
                <Monitor size={15} color="#339CFF" />
              </span>
              <span className="plugin-name">@computer-use</span>
            </div>
            <span className="detail-value">1 exécution</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;
