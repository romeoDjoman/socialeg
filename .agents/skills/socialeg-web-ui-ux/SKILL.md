---
name: socialeg-web-ui-ux
description: Standards, architecture et directives UI/UX de l'application Web Socialeg (Workspace IDE, thèmes CSS, tokens design, composants React, layout et patterns d'interaction). À utiliser lors de toute modification ou création de composant frontend.
---

# 🎨 Guide & Standards UI/UX — Application Web Socialeg

Ce skill documente la vision, l'architecture et les standards UI/UX de l'application web **Socialeg**. Il sert de référence obligatoire pour la création, la modification et l'extension des composants frontend.

---

## 📐 1. Philosophie & Vision Design

L'application web Socialeg adopte une ergonomie inspirée des **IDE professionnels (type VS Code / Codex Desktop)** appliquée au domaine de la **LegalTech en Côte d'Ivoire**.

### Principes clés UX :
1. **Densité d'information et clarté** : Navigation par onglets, fil d'Ariane (breadcrumbs), numération de lignes pour les textes de lois.
2. **Modularité & Layout flexible** : Barre d'activités verticale (`ActivityBar`), panneaux latéraux redimensionnables (`MainSidebar`), et console/terminal bas redimensionnable (`BottomTerminalPanel`).
3. **Thème dynamique fluide (Light & Dark)** : Gestion native des thèmes via attribut `data-theme` et variables CSS.
4. **Productivité Juridique & RH** : Accès direct en un clic aux fonctions d'analyse IA, calculateurs d'indemnités/préavis, et dictionnaire juridique.

---

## 🎨 2. Système de Design Tokens & Thèmes (`theme.css`)

Toutes les couleurs, bordures et ombres doivent **impérativement** utiliser les variables CSS de thème. Aucune couleur hexadécimale brute ne doit être codée en dur dans les composants.

### Palette & Tokens CSS Principaux

| Variable CSS | Usage / Rôle | Thème Clair (`light`) | Thème Sombre (`dark`) |
| :--- | :--- | :--- | :--- |
| `--bg-app` | Fond principal de l'application | `#F8FAFC` | `#151617` |
| `--bg-sidebar` | Fond des barres latérales et de l'ActivityBar | `#F1F5F9` | `#1E1F21` |
| `--bg-sidebar-hover` | État survol éléments sidebar | `#E2E8F0` | `#2A2B2E` |
| `--bg-sidebar-active` | État actif éléments sidebar | `#CBD5E1` | `#343538` |
| `--bg-card` | Fond des cartes & conteneurs | `#FFFFFF` | `#1E1F21` |
| `--bg-card-subtle` | Fond secondaire atténué | `#F8FAFC` | `#26272A` |
| `--bg-card-hover` | Fond au survol des cartes | `#F1F5F9` | `#2D2E32` |
| `--bg-input` | Fond des champs de saisie | `#FFFFFF` | `#191A1C` |
| `--border-color` | Bordures principales | `#E2E8F0` | `#2E3033` |
| `--border-color-subtle` | Bordures secondaires | `#F1F5F9` | `#25272A` |
| `--text-primary` | Texte principal | `#0F172A` | `#EDEDED` |
| `--text-secondary` | Texte secondaire | `#475569` | `#9DA3AE` |
| `--text-muted` | Texte estompé / légendes | `#94A3B8` | `#6C72F` |
| `--accent-color` | Couleur d'accentuation (Bleu Royal) | `#2563EB` | `#339CFF` |
| `--accent-hover` | Survol de la couleur d'accent | `#1D4ED8` | `#52AAFF` |
| `--accent-light` | Fond léger d'accentuation | `#EFF6FF` | `rgba(51, 156, 255, 0.15)` |

---

## 🏗️ 3. Architecture du Layout IDE (`vscode-root-layout`)

Le layout principal s'articule en 4 blocs majeurs disposés en Flexbox :

```mermaid
graph TD
    Root[vscode-root-layout] --> Body[vscode-main-body]
    Body --> ActBar[ActivityBar - 48px / 170px]
    Body --> Sidebar[Left Sidebar - Resizable]
    Body --> HandleV[SidebarResizeHandle]
    Body --> Workspace[vscode-workspace-area]
    Workspace --> Viewport[workspace-editor-viewport]
```

### 1. ActivityBar (`ActivityBar.jsx`)
- **Largeur extensible & Déployée par défaut** : Déployée à `170px` par défaut (`isActivityBarExpanded = true`). En version réduite (`48px`), un tooltip d'infobulle flottant (`.activity-tooltip`) s'affiche au survol de chaque icône pour indiquer le nom de l'onglet.
- **Toggle d'expansion** : Bouton d'action à icône `PanelLeftOpen` / `PanelLeftClose` contrôlant `isActivityBarExpanded`.
- **4 Onglets Principaux (Alignés Mobile Socialeg)** :
  1. 📰 **Actualités** (`news` / `NewsView` / `NewsSidebar`) : Fil d'actualité juridique ivoirien, réformes, SMIG, CNPS, arrêtés.
  2. 📜 **Textes officiels** (`explorer` / `LegalReaderView` / `LegalExplorerSidebar` / `LegalTreeRightSidebar`) : 2 domaines légaux ("Droit du travail" & "Droit de prévoyance"). **Single Source of Truth & Architecture d'État (Document Niveau 2)** :
     - **Règle 1 (Breadcrumb)** : Limite stricte au Niveau 2 (`[Module Niveau 0] > [Domaine Niveau 1] > [Titre Document Niveau 2]`). Jamais d'article dans le fil d'Ariane !
     - **Règle 2 (Onglets Tabs)** : Portent le titre exact du document Niveau 2 (`📄 Code du Travail Ivoirien`) avec `text-ellipsis`.
     - **Règle 3 (Right Sidebar TOC)** : Table des matières (Sommaire) du document Niveau 2. Le clic sur une section effectue un défilement fluide (`scrollToSection`) vers la section dans la vue principale sans altérer ni le Breadcrumb ni l'Onglet !
  3. 📑 **Revues** (`revues` / `RevuesView` / `RevuesSidebar`) : Articles de doctrine juridique, revues, fiches de synthèse.
  4. 🧮 **Outils Pratiques** (`tools` / `LegalCalculatorView` / `ToolsSidebar`) : Simulateurs d'indemnité, calculatrices RH.
- **Outils Secondaires & IA** : Assistant IA (`task`), Lexique (`lexicon`), Ma Box (`box`), Plugins (`plugins`), Paramètres (`settings`).
- **Indicateur actif** : Barre bleue verticale de `3px` positionnée sur le bord gauche via pseudo-élément `.activity-icon-btn.active::before`.

### 2. Barre Latérale Redimensionnable (`MainSidebar.jsx`, `LegalExplorerSidebar.jsx`, etc.)
- **Largeur par défaut** : `260px` (min `180px`, max `500px`).
- **Poignée de redimensionnement** : `SidebarResizeHandle` / `.resize-handle-vertical` (changement de couleur vers `--accent-color` au survol/drag).

### 3. Espace de Travail / Éditeur (`LegalReaderView.jsx`, `LegalCalculatorView.jsx`)
- Contient les **onglets défilants** (`editor-tabs-bar`) avec icône, nom tronqué et bouton de fermeture `X`.
- **Barre de fil d'Ariane (Breadcrumbs)** : Affiche la section du Code du travail / Convention collective et les actions rapides (Favoris, Téléchargement PDF, Analyse IA).
- **Zone de lecture de loi** : Colonne de numéros de ligne (1-indexed, `line-numbers-column`) à gauche et texte légal formaté à droite.

### 4. Panneau Console / Terminal Bas (`BottomTerminalPanel.jsx`)
- **Hauteur redimensionnable** : Défaut `200px` (min `100px`, max `500px`).
- **Onglets console** : Jurisprudence, Calculs RH, Terminal interactif.

---

## 🧩 4. Composants UI & Design Patterns

### A. Cartes de Paramètres & Formulaires (`settings-card`)
- `border: 1px solid var(--border-color)`
- `border-radius: 8px` ou `12px`
- `background-color: var(--bg-card)`
- `padding: 20px`

### B. Champs de Saisie (`text-input-field`, `SelectDropdown`)
- `background-color: var(--bg-input)`
- `border: 1px solid var(--border-color)`
- `border-radius: 6px`
- Focus : `border-color: var(--accent-color)` avec un léger halo (`box-shadow: 0 0 0 2px var(--accent-light)`).

### C. Commutateurs Thème / Options (`ToggleSwitch`)
- Animation fluide de transition `0.2s ease`.
- `background-color: var(--accent-color)` lorsqu'activé.

### D. Cartes de Résultats Légaux (`LegalCalculatorView`)
- Fond mis en valeur : `background-color: var(--bg-card-hover)`
- Bordure d'accentuation : `border-color: var(--accent-color)`
- Montants clés affichés en grande typographie (`32px`, `font-weight: 800`).

---

## 🛠️ 5. Directives de Développement pour l'Agent

Lors de l'ajout ou la modification de fonctionnalités sur l'application Web :

1. **Conservation de l'état global** : Utiliser exclusivement le hook `useApp()` issu de `src/context/AppContext.jsx`.
2. **Utilisation des Icônes** : Utiliser la bibliothèque `lucide-react` (ex: `<BookOpen size={18} />`).
3. **Respect de la typographie** : Utiliser la police `Inter` et respecter l'échelle de tailles (`12px` pour métadonnées, `13px-14px` pour le corps de texte, `18px-24px` pour les titres).
4. **Découpage des fichiers** :
   - Placer les vues principales dans `src/components/main/`
   - Placer les sidebars spécifiques dans `src/components/sidebar/`
   - Placer les éléments atomiques réutilisables dans `src/components/ui/`
5. **Support Thème Sombre / Clair** : Toujours tester le rendu visuel dans les deux modes thématiques.
