'use client';

import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import { SECTION_FILTER_CONFIGS } from '@/data/socialegMobbinData';

interface FilterDropdownPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  selectedFilters: Record<string, string[]>;
  onApplyFilters: (filters: Record<string, string[]>) => void;
  tabKey?: 'news' | 'resources';
}

export function FilterDropdownPopover({
  isOpen,
  onClose,
  selectedFilters,
  onApplyFilters,
  tabKey = 'resources',
}: FilterDropdownPopoverProps) {
  const config = SECTION_FILTER_CONFIGS[tabKey] || SECTION_FILTER_CONFIGS.resources;
  const [activeGroupId, setActiveGroupId] = useState(config.primaryFilters[0]?.id || 'type');
  const [draftFilters, setDraftFilters] = useState<Record<string, string[]>>(selectedFilters);

  if (!isOpen) return null;

  const currentGroup =
    config.primaryFilters.find((g) => g.id === activeGroupId) || config.primaryFilters[0];

  const toggleOption = (groupId: string, optionId: string) => {
    setDraftFilters((prev) => {
      const current = prev[groupId] || [];
      const updated = current.includes(optionId)
        ? current.filter((id) => id !== optionId)
        : [...current, optionId];
      return { ...prev, [groupId]: updated };
    });
  };

  const clearAll = () => {
    setDraftFilters({});
  };

  const apply = () => {
    onApplyFilters(draftFilters);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-28 backdrop-blur-sm animate-in fade-in">
      <div
        className="relative flex w-full max-w-2xl flex-col overflow-hidden rounded-24 border border-border-secondary bg-background-primary shadow-modal animate-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border-primary px-6 py-4">
          <div>
            <h3 className="text-title-3 font-bold text-text-primary">
              Filtrer les {config.counterLabel}
            </h3>
            <p className="text-caption text-text-secondary">
              Affinez vos résultats par type de texte, thématiques ou statut
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-text-secondary hover:bg-background-secondary hover:text-text-primary"
            aria-label="Fermer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Split Body */}
        <div className="grid grid-cols-12 min-h-[320px]">
          {/* Left Column: Filter Groups */}
          <div className="col-span-4 border-r border-border-primary bg-background-secondary/40 p-3">
            <div className="flex flex-col gap-1">
              {config.primaryFilters.map((group) => {
                const count = (draftFilters[group.id] || []).length;
                const isActive = activeGroupId === group.id;
                return (
                  <button
                    key={group.id}
                    onClick={() => setActiveGroupId(group.id)}
                    className={`flex items-center justify-between rounded-12 px-3 py-2.5 text-left text-body-bold transition-colors ${
                      isActive
                        ? 'bg-background-primary text-text-primary shadow-sm'
                        : 'text-text-secondary hover:bg-background-secondary hover:text-text-primary'
                    }`}
                  >
                    <span>{group.label}</span>
                    {count > 0 && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-background-inverse text-[11px] font-bold text-text-inverse">
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Options & Descriptions */}
          <div className="col-span-8 overflow-y-auto p-4 max-h-[380px]">
            <div className="flex flex-col gap-2">
              {currentGroup?.options.map((opt) => {
                const isSelected = (draftFilters[currentGroup.id] || []).includes(opt.id);
                return (
                  <div
                    key={opt.id}
                    onClick={() => toggleOption(currentGroup.id, opt.id)}
                    className={`flex cursor-pointer items-start justify-between rounded-16 border p-3.5 transition-all ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/40 text-blue-900'
                        : 'border-border-primary hover:border-border-secondary-hover hover:bg-background-secondary'
                    }`}
                  >
                    <div className="pr-4">
                      <div className="text-body-bold text-text-primary">{opt.label}</div>
                      <div className="mt-1 text-caption text-text-secondary">{opt.desc}</div>
                    </div>
                    <div
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                        isSelected
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-border-secondary bg-background-primary'
                      }`}
                    >
                      {isSelected && <Check size={13} strokeWidth={3} />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border-primary bg-background-secondary/60 px-6 py-3.5">
          <button
            onClick={clearAll}
            className="text-body-bold text-text-secondary hover:text-text-primary"
          >
            Tout effacer
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="rounded-full px-4 py-2 text-body-bold text-text-secondary hover:bg-background-secondary"
            >
              Annuler
            </button>
            <button
              onClick={apply}
              className="rounded-full bg-background-inverse px-6 py-2 text-body-bold text-text-inverse hover:bg-background-inverse-hover"
            >
              Appliquer les filtres
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

