import React, { useState } from 'react';
import {
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  BookText,
  FileCheck,
  Scale,
  FolderGit2,
  FileSpreadsheet,
  Calendar,
  Percent,
  TrendingUp,
  Tag,
  Star,
  Clock,
  ChevronRight,
  ShieldCheck,
  Building2,
  Sparkles
} from 'lucide-react';
import { useUIStore } from '../../store/useUIStore';
import { Kbd } from '../ui/Kbd';
import { Badge } from '../ui/Badge';
import { Tooltip } from '../ui/Tooltip';

/**
 * LeftSidebar (240px) — Volet hiérarchique secondaire rétractable
 * Référence : Linear Web Collapsible Sidebar / VS Code
 */
export function LeftSidebar() {
  const activeModule = useUIStore((state) => state.activeModule);
  const sidebarCollapsed = useUIStore((state) => state.sidebarCollapsed);
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);
  const [filterQuery, setFilterQuery] = useState('');

  // Contenu contextuel de la sidebar selon le module sélectionné
  const getSidebarData = () => {
    switch (activeModule) {
      case 'legal':
        return {
          title: 'Textes Juridiques',
          badge: 'Officiel',
          sections: [
            {
              title: 'Codes en Vigueur',
              items: [
                { id: 'code-travail', label: 'Code du Travail ivoirien', icon: BookText, count: '416 art.', active: true },
                { id: 'prevoyance-sociale', label: 'Code de Prévoyance Sociale', icon: ShieldCheck, count: '184 art.' },
              ]
            },
            {
              title: 'Décrets Majeurs',
              items: [
                { id: 'decret-96-200', label: 'Décret n° 96-200 (Licenciement)', icon: Scale },
                { id: 'decret-96-201', label: 'Décret n° 96-201 (Préavis)', icon: Scale },
                { id: 'decret-smig', label: 'Décret n° 2022-986 (SMIG)', icon: Scale, badge: '75 000 F' }
              ]
            },
            {
              title: 'Conventions Collectives',
              items: [
                { id: 'cci-inter', label: 'Convention Collective Interprofessionnelle', icon: Building2 },
                { id: 'cbn-banque', label: 'Secteur Banque & Assurance', icon: Building2 }
              ]
            }
          ]
        };

      case 'tools':
        return {
          title: 'Simulateurs RH',
          badge: 'Interactif',
          sections: [
            {
              title: 'Rupture & Indemnités',
              items: [
                { id: 'stc-calc', label: 'Solde de Tout Compte (STC)', icon: FileSpreadsheet, active: true, badge: 'D. 96-200' },
                { id: 'preavis-calc', label: 'Préavis Conventionnel', icon: Calendar, badge: 'D. 96-201' },
                { id: 'conges-calc', label: 'Indemnité Congés Payés', icon: Clock }
              ]
            },
            {
              title: 'Rémunération & Barèmes',
              items: [
                { id: 'heures-sup', label: 'Heures Supplémentaires (+15% à 100%)', icon: Percent },
                { id: 'smig-bareme', label: 'Grille SMIG & SMAG Côte d\'Ivoire', icon: TrendingUp }
              ]
            }
          ]
        };

      case 'news':
        return {
          title: 'Veille & Actualités',
          sections: [
            {
              title: 'Thématiques',
              items: [
                { id: 'all-news', label: 'Toutes les actualités', icon: Tag, count: '24', active: true },
                { id: 'news-travail', label: 'Droit du travail & RH', icon: Tag, count: '14' },
                { id: 'news-cnps', label: 'CNPS & Prévoyance', icon: Tag, count: '6' },
                { id: 'news-juris', label: 'Jurisprudence & Arrêts', icon: Tag, count: '4' }
              ]
            }
          ]
        };

      case 'box':
        return {
          title: 'Ma Box Personnelle',
          sections: [
            {
              title: 'Dossiers',
              items: [
                { id: 'box-saved', label: 'Articles épinglés', icon: Star, count: '8', active: true },
                { id: 'box-sims', label: 'Simulations sauvegardées', icon: FileCheck, count: '3' },
                { id: 'box-recents', label: 'Consultations récentes', icon: Clock, count: '12' }
              ]
            }
          ]
        };

      case 'lexicon':
        return {
          title: 'Lexique Juridique',
          sections: [
            {
              title: 'Index Alphabétique',
              items: [
                { id: 'lex-all', label: 'Tous les termes (A-Z)', icon: BookText, count: '142', active: true },
                { id: 'lex-contrat', label: 'Contrat & Rupture', icon: Tag, count: '48' },
                { id: 'lex-salaires', label: 'Salaires & Charges', icon: Tag, count: '35' }
              ]
            }
          ]
        };

      default:
        return {
          title: 'Espace de Travail',
          badge: 'Socialeg',
          sections: [
            {
              title: 'Accès Rapides',
              items: [
                { id: 'dash-overview', label: 'Tableau de bord', icon: FolderGit2, active: true },
                { id: 'dash-texts', label: 'Codes officiels phares', icon: BookText },
                { id: 'dash-tools', label: 'Simulateurs de calcul', icon: FileSpreadsheet },
                { id: 'dash-assistant', label: 'Assistant Juridique IA', icon: Sparkles, badge: 'Beta' }
              ]
            },
            {
              title: 'Activité Récente',
              items: [
                { id: 'rec-1', label: 'Art. 14.1 (Rupture du CDI)', icon: Clock },
                { id: 'rec-2', label: 'Simulation STC Ouvrier 5 ans', icon: Clock }
              ]
            }
          ]
        };
    }
  };

  const data = getSidebarData();

  if (sidebarCollapsed) {
    return (
      <aside className="sl-sidebar sl-sidebar--collapsed" aria-label="Volet replié">
        <Tooltip content="Déployer le volet (⌘B)" position="right">
          <button
            type="button"
            className="sl-sidebar__expand-btn"
            onClick={toggleSidebar}
            aria-label="Déployer la barre latérale"
          >
            <PanelLeftOpen size={18} />
          </button>
        </Tooltip>
      </aside>
    );
  }

  return (
    <aside className="sl-sidebar" aria-label={data.title}>
      {/* En-tête de la Sidebar */}
      <div className="sl-sidebar__header">
        <div className="sl-sidebar__title-group">
          <h2 className="sl-sidebar__title">{data.title}</h2>
          {data.badge && <Badge variant="neutral" size="sm">{data.badge}</Badge>}
        </div>

        <Tooltip content="Replier le volet (⌘B)" position="bottom">
          <button
            type="button"
            className="sl-sidebar__collapse-btn"
            onClick={toggleSidebar}
            aria-label="Replier la barre latérale (⌘B)"
          >
            <PanelLeftClose size={16} />
          </button>
        </Tooltip>
      </div>

      {/* Champ de filtrage interne rapide */}
      <div className="sl-sidebar__search-box">
        <div className="sl-sidebar__search-input-wrapper">
          <Search size={14} className="sl-sidebar__search-icon" />
          <input
            type="text"
            className="sl-sidebar__search-input"
            placeholder="Filtrer la liste..."
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Contenu déroulant */}
      <div className="sl-sidebar__content">
        {data.sections.map((section, sIdx) => {
          const filteredItems = section.items.filter((item) =>
            item.label.toLowerCase().includes(filterQuery.toLowerCase())
          );

          if (filteredItems.length === 0) return null;

          return (
            <div key={sIdx} className="sl-sidebar__section">
              <div className="sl-sidebar__section-title">{section.title}</div>
              <ul className="sl-sidebar__list" role="list">
                {filteredItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={`sl-sidebar__item ${item.active ? 'sl-sidebar__item--active' : ''}`}
                      >
                        <Icon size={16} className="sl-sidebar__item-icon" />
                        <span className="sl-sidebar__item-label">{item.label}</span>
                        {item.badge && <Badge variant="gold" size="sm">{item.badge}</Badge>}
                        {item.count && <span className="sl-sidebar__item-count">{item.count}</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Pied de sidebar : Raccourci info */}
      <div className="sl-sidebar__footer">
        <span className="sl-sidebar__shortcut-hint">
          Replier : <Kbd>⌘B</Kbd>
        </span>
      </div>
    </aside>
  );
}

export default LeftSidebar;
