import React from 'react';
import { Scale, Calculator, Newspaper, Bookmark, Settings, BookOpen, Library, Sparkles, ArrowRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { useUIStore } from '../../store/useUIStore';

function PlaceholderBase({ title, subtitle, icon: Icon, badge, targetPhase, description }) {
  const setActiveModule = useUIStore((state) => state.setActiveModule);

  return (
    <div className="sl-placeholder-page">
      <Card className="sl-placeholder-card">
        <div className="sl-placeholder-icon-box">
          <Icon size={32} className="sl-placeholder-icon" />
        </div>
        <div className="sl-placeholder-badge-row">
          <Badge variant="gold" size="md">{badge}</Badge>
          <Badge variant="demo" size="sm">[DÉMO / CADRÉ POUR {targetPhase}]</Badge>
        </div>
        <h2 className="sl-placeholder-title">{title}</h2>
        <p className="sl-placeholder-subtitle">{subtitle}</p>
        <p className="sl-placeholder-desc">{description}</p>
        <div className="sl-placeholder-actions">
          <Button variant="primary" size="md" onClick={() => setActiveModule('dashboard')}>
            Retour au Tableau de Bord
          </Button>
        </div>
      </Card>
    </div>
  );
}

export function LegalPlaceholderView() {
  return (
    <PlaceholderBase
      title="Bibliothèque des Textes Juridiques Officiels"
      subtitle="Code du Travail ivoirien, Décrets d'application & Conventions collectives"
      icon={Scale}
      badge="Textes Officiels"
      targetPhase="PHASE 3 (LECTEUR 3 PANNEAUX)"
      description="Ce module accueillera l'arborescence complète (Livre > Titre > Chapitre > Section > Article) avec virtualisation de défilement à 60 FPS et moteur de recherche FTS local sub-15ms."
    />
  );
}

export function ToolsPlaceholderView() {
  return (
    <PlaceholderBase
      title="Suite de Simulateurs RH & Calculs Légaux"
      subtitle="Solde de Tout Compte (STC), Préavis conventionnel & Congés payés"
      icon={Calculator}
      badge="Simulateurs RH"
      targetPhase="PHASE 5 (WORKBENCH STC)"
      description="Ce module intégrera le split-screen workbench réactif : formulaire de paramètres à gauche, synthèse financière en temps réel à droite conforme aux décrets 96-200 et 96-201."
    />
  );
}

export function NewsPlaceholderView() {
  return (
    <PlaceholderBase
      title="Veille Légale, Sociale & Presse Spécialisée"
      subtitle="Fil d'actualité du droit social en Côte d'Ivoire"
      icon={Newspaper}
      badge="Actualités"
      targetPhase="PHASE 8 (CMS & PRESSE)"
      description="Accédez aux réformes législatives, accords de branches syndicales et jurisprudences de la Cour Suprême."
    />
  );
}

export function RevuesPlaceholderView() {
  return (
    <PlaceholderBase
      title="Doctrine, Revues & Décryptages d'Experts"
      subtitle="Analyses de fond rédigées par des avocats et professeurs de droit"
      icon={Library}
      badge="Doctrine"
      targetPhase="PHASE 8 (REVUES)"
      description="Articles de doctrine juridique avec citations légales cliquables et renvois directs vers les articles de loi."
    />
  );
}

export function LexiconPlaceholderView() {
  return (
    <PlaceholderBase
      title="Dictionnaire des Termes Juridiques Ivoiriens"
      subtitle="Index alphabétique complet de A à Z avec définitions et contextes légaux"
      icon={BookOpen}
      badge="Lexique Juridique"
      targetPhase="PHASE 4 (DICTIONNAIRE)"
      description="Recherche instantanée et fiches détaillées des termes du droit social (Forclusion, Préavis, Rupture abusive, etc.)."
    />
  );
}

export function BoxPlaceholderView() {
  return (
    <PlaceholderBase
      title="Ma Box — Cartable Juridique Personnel"
      subtitle="Articles épinglés, fiches de calcul sauvegardées et historique de consultation"
      icon={Bookmark}
      badge="Ma Box"
      targetPhase="PHASE 7 (FAVORIS)"
      description="Votre coffre-fort juridique personnel avec synchronisation locale et gestion des signets par dossiers thématiques."
    />
  );
}

export function SettingsPlaceholderView() {
  return (
    <PlaceholderBase
      title="Centre de Paramètres & Compte"
      subtitle="Gestion de profil, sécurité, affichage et préférences de notification"
      icon={Settings}
      badge="Paramètres"
      targetPhase="PHASE 2 & SUIVANTES"
      description="Configurez votre compte, vos coordonnées professionnelles et vos préférences d'affichage."
    />
  );
}

