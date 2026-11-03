import React, { useState, useEffect, useRef } from 'react';
import { Search, Scale, FileSpreadsheet, Newspaper, ArrowRight, X } from 'lucide-react';
import { useUIStore } from '../../store/useUIStore';
import { Kbd } from '../ui/Kbd';
import { Badge } from '../ui/Badge';

/**
 * Command Palette (Spotlight ⌘K)
 * Référence : Raycast Web / Linear Command Menu
 */
export function SearchModal() {
  const searchModalOpen = useUIStore((state) => state.searchModalOpen);
  const setSearchModalOpen = useUIStore((state) => state.setSearchModalOpen);
  const setActiveModule = useUIStore((state) => state.setActiveModule);

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  // Éléments de démonstration clairement étiquetés
  const mockItems = [
    { id: '1', title: 'Article 14.1 — Rupture du contrat de travail à durée indéterminée', category: 'Code du Travail', module: 'legal', icon: Scale },
    { id: '2', title: 'Décret n° 96-200 — Barème officiel des indemnités de licenciement', category: 'Décret', module: 'legal', icon: Scale },
    { id: '3', title: 'Simulateur d\'Indemnité de Licenciement (STC)', category: 'Calculateur RH', module: 'tools', icon: FileSpreadsheet },
    { id: '4', title: 'Calculateur de Préavis conventionnel (Décret 96-201)', category: 'Calculateur RH', module: 'tools', icon: FileSpreadsheet },
    { id: '5', title: 'Revalorisation du SMIG à 75 000 FCFA en Côte d\'Ivoire', category: 'Actualité', module: 'news', icon: Newspaper },
    { id: '6', title: 'Régime des heures supplémentaires (+15% à 100%)', category: 'Barème', module: 'tools', icon: FileSpreadsheet },
  ];

  const filteredItems = query.trim()
    ? mockItems.filter((i) => i.title.toLowerCase().includes(query.toLowerCase()) || i.category.toLowerCase().includes(query.toLowerCase()))
    : mockItems;

  useEffect(() => {
    if (searchModalOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [searchModalOpen]);

  const handleSelect = (item) => {
    setActiveModule(item.module);
    setSearchModalOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredItems.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + (filteredItems.length || 1)) % (filteredItems.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        handleSelect(filteredItems[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setSearchModalOpen(false);
    }
  };

  if (!searchModalOpen) return null;

  return (
    <div
      className="sl-modal-overlay"
      onClick={() => setSearchModalOpen(false)}
      role="presentation"
    >
      <div
        className="sl-spotlight-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Recherche universelle"
      >
        {/* Champ de saisie Spotlight */}
        <div className="sl-spotlight-header">
          <Search size={18} className="sl-spotlight-search-icon" />
          <input
            ref={inputRef}
            type="text"
            className="sl-spotlight-input"
            placeholder="Rechercher un article, décret, simulateur..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
          />
          <button
            type="button"
            className="sl-modal-close-btn"
            onClick={() => setSearchModalOpen(false)}
            aria-label="Fermer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Liste des résultats */}
        <div className="sl-spotlight-results" role="listbox">
          <div className="sl-spotlight-results-header">
            <span>Suggestions instantanées</span>
            <Badge variant="demo" size="sm">[DÉMO]</Badge>
          </div>

          {filteredItems.length === 0 ? (
            <div className="sl-spotlight-empty">
              Aucun résultat pour « {query} »
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  className={`sl-spotlight-item ${isSelected ? 'sl-spotlight-item--selected' : ''}`}
                  onClick={() => handleSelect(item)}
                  role="option"
                  aria-selected={isSelected}
                >
                  <div className="sl-spotlight-item-left">
                    <Icon size={16} className="sl-spotlight-item-icon" />
                    <span className="sl-spotlight-item-title">{item.title}</span>
                  </div>
                  <div className="sl-spotlight-item-right">
                    <span className="sl-spotlight-item-cat">{item.category}</span>
                    <ArrowRight size={14} className="sl-spotlight-item-arrow" />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Pied : Raccourcis de navigation */}
        <div className="sl-spotlight-footer">
          <div className="sl-spotlight-hints">
            <span><Kbd>↑</Kbd> <Kbd>↓</Kbd> Naviguer</span>
            <span><Kbd>Entrée</Kbd> Ouvrir</span>
            <span><Kbd>Échap</Kbd> Fermer</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SearchModal;

