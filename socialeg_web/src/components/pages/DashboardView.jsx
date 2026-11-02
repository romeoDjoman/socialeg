import React from 'react';
import {
  Scale,
  Calculator,
  Newspaper,
  BookOpen,
  ArrowRight,
  TrendingUp,
  FileCheck,
  ShieldCheck,
  Building2,
  Clock,
  Sparkles
} from 'lucide-react';
import { useUIStore } from '../../store/useUIStore';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

/**
 * DashboardView — Vue d'accueil du Workspace Socialeg (Phase 1)
 * Présentation des accès rapides, des textes clés et des lanceurs d'outils.
 */
export function DashboardView() {
  const setActiveModule = useUIStore((state) => state.setActiveModule);
  const toggleSearchModal = useUIStore((state) => state.toggleSearchModal);

  return (
    <div className="sl-dashboard">
      {/* Bannière de Bienvenue */}
      <div className="sl-dashboard__hero">
        <div className="sl-dashboard__hero-text">
          <div className="sl-dashboard__hero-badge-row">
            <Badge variant="pro" size="sm">SOCIALEG WORKSPACE</Badge>
            <Badge variant="demo" size="sm">[DÉMO / PHASE 1 : SHELL & SOCLE]</Badge>
          </div>
          <h1 className="sl-dashboard__hero-title">
            Le Droit du Travail Ivoirien à portée de main
          </h1>
          <p className="sl-dashboard__hero-subtitle">
            Accédez instantanément aux codes consolidés, simulateurs d'indemnités de rupture (Décret 96-200) et à la veille sociale certifiée.
          </p>
        </div>

        <div className="sl-dashboard__hero-actions">
          <Button
            variant="primary"
            size="md"
            icon={Scale}
            onClick={() => setActiveModule('legal')}
          >
            Consulter les Codes
          </Button>
          <Button
            variant="secondary"
            size="md"
            icon={Calculator}
            onClick={() => setActiveModule('tools')}
          >
            Lancer un Calcul STC
          </Button>
        </div>
      </div>

      {/* Grille des Indicateurs Clés */}
      <div className="sl-dashboard__metrics-grid">
        <Card className="sl-metric-card">
          <div className="sl-metric-card__header">
            <span className="sl-metric-card__label">Textes & Articles</span>
            <Scale size={18} className="sl-metric-card__icon" />
          </div>
          <div className="sl-metric-card__value">416+</div>
          <div className="sl-metric-card__footer">
            <Badge variant="gold" size="sm">Code du Travail</Badge>
            <span className="sl-metric-card__sub">Loi n° 2015-532</span>
          </div>
        </Card>

        <Card className="sl-metric-card">
          <div className="sl-metric-card__header">
            <span className="sl-metric-card__label">Simulateurs Certifiés</span>
            <Calculator size={18} className="sl-metric-card__icon" />
          </div>
          <div className="sl-metric-card__value">3 Moteurs</div>
          <div className="sl-metric-card__footer">
            <Badge variant="green" size="sm">Décret 96-200</Badge>
            <span className="sl-metric-card__sub">STC & Préavis</span>
          </div>
        </Card>

        <Card className="sl-metric-card">
          <div className="sl-metric-card__header">
            <span className="sl-metric-card__label">SMIG Réglementaire</span>
            <TrendingUp size={18} className="sl-metric-card__icon" />
          </div>
          <div className="sl-metric-card__value">75 000 F</div>
          <div className="sl-metric-card__footer">
            <Badge variant="blue" size="sm">Décret 2022-986</Badge>
            <span className="sl-metric-card__sub">En vigueur CI</span>
          </div>
        </Card>

        <Card className="sl-metric-card">
          <div className="sl-metric-card__header">
            <span className="sl-metric-card__label">Articles Épinglés</span>
            <FileCheck size={18} className="sl-metric-card__icon" />
          </div>
          <div className="sl-metric-card__value">8</div>
          <div className="sl-metric-card__footer">
            <Badge variant="neutral" size="sm">Ma Box</Badge>
            <span className="sl-metric-card__sub">Accès hors-ligne</span>
          </div>
        </Card>
      </div>

      {/* Section Deux Colonnes : Textes Phares & Simulateurs */}
      <div className="sl-dashboard__content-split">
        {/* Colonne Gauche : Textes Juridiques Phares */}
        <div className="sl-dashboard__column">
          <div className="sl-dashboard__section-header">
            <div>
              <h2 className="sl-dashboard__section-title">Textes Juridiques Phares</h2>
              <p className="sl-dashboard__section-desc">Accédez directement aux textes de référence ivoiriens</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              icon={ArrowRight}
              iconPosition="right"
              onClick={() => setActiveModule('legal')}
            >
              Tous les textes
            </Button>
          </div>

          <div className="sl-dashboard__cards-list">
            <Card interactive onClick={() => setActiveModule('legal')}>
              <div className="sl-resource-row">
                <div className="sl-resource-row__icon-box">
                  <Scale size={20} />
                </div>
                <div className="sl-resource-row__details">
                  <div className="sl-resource-row__title-row">
                    <span className="sl-resource-row__title">Code du Travail Ivoirien</span>
                    <Badge variant="gold" size="sm">Loi n° 2015-532</Badge>
                  </div>
                  <p className="sl-resource-row__desc">
                    416 articles organisés en 7 livres régissant l'emploi, les contrats et les relations professionnelles.
                  </p>
                </div>
              </div>
            </Card>

            <Card interactive onClick={() => setActiveModule('legal')}>
              <div className="sl-resource-row">
                <div className="sl-resource-row__icon-box">
                  <ShieldCheck size={20} />
                </div>
                <div className="sl-resource-row__details">
                  <div className="sl-resource-row__title-row">
                    <span className="sl-resource-row__title">Décret n° 96-200 sur le Licenciement</span>
                    <Badge variant="neutral" size="sm">Décret d'application</Badge>
                  </div>
                  <p className="sl-resource-row__desc">
                    Barème officiel de l'indemnité de licenciement : 30% (1-5 ans), 35% (6-10 ans), 40% (au-delà).
                  </p>
                </div>
              </div>
            </Card>

            <Card interactive onClick={() => setActiveModule('legal')}>
              <div className="sl-resource-row">
                <div className="sl-resource-row__icon-box">
                  <Building2 size={20} />
                </div>
                <div className="sl-resource-row__details">
                  <div className="sl-resource-row__title-row">
                    <span className="sl-resource-row__title">Convention Collective Interprofessionnelle</span>
                    <Badge variant="neutral" size="sm">Accord national</Badge>
                  </div>
                  <p className="sl-resource-row__desc">
                    Dispositions conventionnelles relatives aux congés, primes d'ancienneté et préavis.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Colonne Droite : Simulateurs RH & Actualités */}
        <div className="sl-dashboard__column">
          <div className="sl-dashboard__section-header">
            <div>
              <h2 className="sl-dashboard__section-title">Outils RH & Simulateurs</h2>
              <p className="sl-dashboard__section-desc">Calculatrices instantanées certifiées par le droit ivoirien</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              icon={ArrowRight}
              iconPosition="right"
              onClick={() => setActiveModule('tools')}
            >
              Tous les outils
            </Button>
          </div>

          <div className="sl-dashboard__cards-list">
            <Card interactive onClick={() => setActiveModule('tools')}>
              <div className="sl-resource-row">
                <div className="sl-resource-row__icon-box sl-resource-row__icon-box--green">
                  <Calculator size={20} />
                </div>
                <div className="sl-resource-row__details">
                  <div className="sl-resource-row__title-row">
                    <span className="sl-resource-row__title">Calculateur de Solde de Tout Compte (STC)</span>
                    <Badge variant="green" size="sm">Interactif</Badge>
                  </div>
                  <p className="sl-resource-row__desc">
                    Estimation automatisée de l'indemnité de licenciement, préavis compensateur et congés payés.
                  </p>
                </div>
              </div>
            </Card>

            <Card interactive onClick={() => setActiveModule('tools')}>
              <div className="sl-resource-row">
                <div className="sl-resource-row__icon-box sl-resource-row__icon-box--gold">
                  <Clock size={20} />
                </div>
                <div className="sl-resource-row__details">
                  <div className="sl-resource-row__title-row">
                    <span className="sl-resource-row__title">Simulateur de Préavis (Décret 96-201)</span>
                    <Badge variant="gold" size="sm">Conventionnel</Badge>
                  </div>
                  <p className="sl-resource-row__desc">
                    Calcul de la durée de préavis selon l'ancienneté et la catégorie socio-professionnelle.
                  </p>
                </div>
              </div>
            </Card>

            <Card interactive onClick={() => setActiveModule('news')}>
              <div className="sl-resource-row">
                <div className="sl-resource-row__icon-box sl-resource-row__icon-box--blue">
                  <Newspaper size={20} />
                </div>
                <div className="sl-resource-row__details">
                  <div className="sl-resource-row__title-row">
                    <span className="sl-resource-row__title">Veille Juridique & Sociale CI</span>
                    <Badge variant="blue" size="sm">Temps Réel</Badge>
                  </div>
                  <p className="sl-resource-row__desc">
                    Les 7 dernières réformes législatives, accords syndicaux et décisions de la Cour Suprême.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardView;
