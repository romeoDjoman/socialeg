# 07 — Préparation UI/UX de Socialeg Web avec Références Mobbin (Revue Qualité)

Ce document définit la stratégie de conception et de transposition UI/UX pour **Socialeg Web**, en s'appuyant rigoureusement sur les standards d'interface issus de benchmarks d'applications réelles et de l'ingénierie inverse de la plateforme web **Mobbin** (`mobbin.com`).

---

## 1. Cadre Méthodologique et Références Réelles

> [!NOTE]
> **Précision Méthodologique Fondamentale :**
> **Mobbin** est une plateforme de référence répertoriant les flux d'écrans et design patterns d'applications réelles (iOS et Web). Mobbin ne commercialise ni ne publie de "design system officiel" sous le nom "Mobbin Obsidian".
> La dénomination stylistique retenue dans ce projet désigne :
> 1. Les **tokens et métriques réels** extraits de l'interface web de `mobbin.com` (ActivityBar 56px, bordures `#232328`, surfaces `#0A0A0C` et `#141417`).
> 2. Les **patterns UI d'applications professionnelles de référence** documentées sur Mobbin (Linear, Notion, Stripe, GitHub).

* **Compétences Mobbin exploitées dans l'environnement** :
  - `mobbin/skills/best-practices` : Règle de sélection de patterns basés sur des cas d'usage réels et vérifiés.
  - `mobbin/skills/search` : Formulation de requêtes de design par cas d'usage ("paywall modal with plan cards", "command palette", "documentation 3-pane layout").
  - `mobbin/skills/redesign-screen` : Adaptation d'écrans mobiles étroits vers des interfaces desktop riches sans transposition littérale.
  - `mobbin/skills/plain-writing` : Directives de clarté et de concision dans les interfaces professionnelles.

---

## 2. Principes Directeurs d'Adaptation Mobile vers Web

> [!IMPORTANT]
> **Règle Fondamentale : Pas de Transposition Littérale du Mobile sur le Web.**
> Socialeg Web ne doit en aucun cas se réduire à une application mobile étirée sur grand écran ou confinée dans une boîte étroite.
> Elle doit adopter les paradigmes d'un **Workspace Juridique Professionnel (Desktop IDE)** : densité d'information optimisée, navigation multi-panneaux, ergonomie clavier (`⌘K`, `/`, `Esc`), et fluidité des transitions.

### Piliers de l'Expérience Mobbin Web :
1. **Architecture en Panneaux Flexibles (Multi-Pane Workspace)** :
   - Panneau de commande gauche rétractable (ActivityBar 56px + Sidebar 240px).
   - Zone de travail centrale dominante (fluid width ou canevas centré de lecture typographique optimale de 768px).
   - Inspecteur contextuel droit (280px à 320px) pour les métadonnées juridiques, notes et références associées.
2. **Navigation Hybride Universelle** :
   - Raccourci global `⌘K` (Spotlight Palette) permettant d'accéder instantanément à n'importe quel article de loi, outil ou simulation en moins de 3 frappes.
   - Raccourci `?` pour ouvrir la cheatsheet des touches clavier.
3. **Densité Visuelle Contrôlée** :
   - Typographie soignée avec échelle modulaire (11px micro-labels à 24px titres de section).
   - Cartes avec bordures subtiles (`1px solid rgba(255,255,255,0.08)`), micro-ombres portées et hover glow au survol.

---

## 3. Matrice de Correspondance des Patterns UI/UX et Mesures Observées

| Composant / Écran Mobile | Pattern Web Recommandé | Rôle & Comportement Desktop / Tablette | Application & Écran Réel de Référence | Dimensions & Mesures Constatées |
| :--- | :--- | :--- | :--- | :--- |
| **Navigation Principale** (`main_tab_screen.dart` - BottomNav) | **ActivityBar + LeftSidebar** pliante | Barre latérale persistante avec icônes 20px, badges de notification, et panneau dépliant avec arborescence hiérarchique. | **Linear Web / VS Code** (Navigation principale) | ActivityBar : **56px** fixe ; Sidebar dépliée : **240px** ; Raccourci bascule `⌘B`. |
| **Recherche Globale** (`global_search_screen.dart`) | **Command Palette (Spotlight ⌘K) + Mega-Popover** | Fenêtre modale centrée avec champ de saisie auto-focalisé, filtres à facettes (Codes, Décrets, Jurisprudence), et navigation clavier. | **Linear Web / Raycast Web** (Spotlight modal) | Largeur modale : **640px** ; Hauteur max : **480px** ; Backdrop-blur : **8px** ; Touches : `⌘K`, `↑`, `↓`, `Entrée`. |
| **Lecteur Juridique** (`legal_document_reader_screen.dart`) | **3-Pane Document Workspace** | Volet gauche : table des matières interactive (`Livre > Titre > Chapitre`) ; Volet central : texte aéré avec anchor-links par article ; Volet droit : métadonnées et actions (Copier, Citer, Favoris, PDF). | **Notion Web / GitHub Docs** (Documentation multi-niveaux) | Volet gauche : **280px** ; Colonne lecture : **720px max** (confort typographique) ; Volet droit : **300px**. |
| **Simulateurs RH & Outils** (`tool_detail_screen.dart`) | **Split-Screen Workbench** | Volet gauche : formulaire de saisie réactif (champs montants, dates, sélecteurs segmented) ; Volet droit : synthèse temps réel des indemnités avec graphiques et export. | **Stripe Dashboard / Calconic** (Outils de calcul financier) | Ratio écran : **50% / 50%** sur desktop ; Panneau résultat collant (*sticky*) lors du défilement. |
| **Filtres de Catalogue** (`FilterChips`, drawers) | **2-Column Filter Popover** | Popover flottant avec onglets verticaux de catégories (Domaines, Types de textes, Années) et cases à cocher avec compteurs de résultats dynamiques. | **Mobbin Web (`mobbin.com`)** (Filter Popover Sheet) | Largeur popover : **440px** ; Colonne catégories : **140px** ; Colonne valeurs : **300px** ; Séparateur `#232328`. |
| **Boîte à Outils & Favoris** (`box_screen.dart` - BoxDrawer) | **Quick-Access Slide-Over Panel (Drawer Droit)** | Tiroir latéral droit accessible en 1 clic ou raccourci `⌘B`, listant les articles épinglés, notes personnelles et simulations récentes. | **Linear / GitHub** (Slide-over drawer) | Largeur tiroir : **380px** ; Animation d'entrée : slide horizontal `250ms cubic-bezier(0.16, 1, 0.3, 1)`. |
| **Paywall & Abonnements** (`premium_paywall.dart`) | **ProPaywallModal & Pricing Cards Stack** | Modale immersive avec basculeur Mensuel / Annuel (-20%), comparaison en tableau des fonctionnalités, et sélecteur d'onglets pour CinetPay et Stripe. | **Mobbin Web (`mobbin.com`)** (Pro Upgrade Modal) | Modale largeur : **780px** ; Rayon de courbure : **16px** ; Cartes de formule : bordure dorée `#F8D448` sur le plan vedette. |
| **Détail d'Actualité** (`news_detail_screen.dart`) | **Editorial Long-Read Article View** | En-tête héro avec métadonnées (auteur, date, temps de lecture), typographie optimisée pour la lecture longue, table des matières sticky. | **Medium / Substack** (Reader view) | Colonne centrale : **680px** ; Interligne : `1.65` ; Titre : `28px font-weight: 700` ; Image héro ratio 16:9. |
| **Back-office Admin** (`admin_dashboard_screen.dart`) | **Responsive Admin Console Layout** | Sidebar dédiée, cartes KPI métriques avec sparklines d'évolution, tableau de données avec tri sur colonnes, pagination et actions groupées. | **Tailwind UI / Tremor Dashboard** | Sidebar : **260px** ; Grille de cartes KPI : 4 colonnes sur écran large (min 240px par carte). |
| **Gestion des Raccourcis** (Inexistant sur mobile) | **ShortcutsModal (`?`)** | Modale affichant la grille des raccourcis clavier organisés par thématiques (Navigation, Lecture, Actions, Recherche). | **Figma Web / GitHub** (Keyboard shortcuts sheet) | Modale largeur : **560px** ; Touche de raccourci `?` ; Pastilles de touches (`<kbd>`) avec bordure et relief 3D. |

---

## 4. Spécifications des Composants Clés

### A. Layout Global (`MobbinLayout`)
* **Breakpoints Responsives** :
  - `Desktop XL` (>= 1440px) : 3 panneaux complets visibles simultanément.
  - `Desktop L` (1024px - 1439px) : ActivityBar + Sidebar + Contenu principal (l'inspecteur droit devient un slide-over escamotable).
  - `Tablette` (768px - 1023px) : ActivityBar icônes seules (56px) + Contenu principal.
  - `Mobile Web` (< 768px) : Top bar simplifiée avec menu burger + Bottom bar Mobbin condensée.

### B. Typographie et Hiérarchie
* **Famille de police** : `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`.
* **Échelle modulaire** :
  - Titres de section : `font-size: 20px`, `font-weight: 700`, `letter-spacing: -0.02em`.
  - Articles de loi (titre) : `font-size: 16px`, `font-weight: 600`.
  - Corps de texte juridique : `font-size: 15px`, `line-height: 1.65`, `color: #E2E8F0`.
  - Métadonnées & tags : `font-size: 12px`, `font-weight: 500`, `text-transform: uppercase`.

### C. Système de Couleurs et Contraste (Mode Sombre / Mode Clair)
* **Tokens Sombre (Défaut)** :
  - Background Primaire : `#000000`
  - Surface Panneaux : `#0A0A0C`
  - Surface Cartes & Inputs : `#141417`
  - Bordures : `#232328`
  - Accent Doré Législation : `#F8D448`
  - Accent Succès : `#22C55E`
  - Accent Alerte / Attention : `#EF4444`
* **Tokens Clair (Optionnel)** :
  - Background Primaire : `#F8FAFC`
  - Surface Panneaux : `#FFFFFF`
  - Bordures : `#E2E8F0`
  - Accent Primaire : `#051E34` (Bleu Institutionnel Socialeg)

