# 07 — Préparation UI/UX de Socialeg Web avec Mobbin

Ce document définit la stratégie de conception et de transposition UI/UX pour **Socialeg Web**, en s'appuyant rigoureusement sur les standards d'interface **Mobbin** et les compétences d'ingénierie inversée Mobbin formalisées dans l'espace de travail.

---

## 1. Déclaration de Conformité et État des Compétences Mobbin

* **Compétences Mobbin identifiées dans l'environnement** :
  - `mobbin/skills/best-practices` : Principes fondamentaux d'extraction de références UI réelles.
  - `mobbin/skills/search` : Méthodologie de ciblage des patterns d'interface (écrans, flows, sections).
  - `mobbin/skills/redesign-screen` : Stratégie de reconception d'écrans mobiles vers des layouts web modernes.
  - `mobbin/skills/plain-writing` : Directives de clarté rédactionnelle dans les interfaces.
* **Système de Design Mobbin Intégré** :
  - Tokens CSS formalisés dans `socialeg_web/src/styles/mobbin-tokens.css` et `mobbin-layout.css`.
  - Bibliothèque de composants modulaires Mobbin dans `socialeg_web/src/components/mobbin/`.
  - Palette sombre signature *Mobbin Obsidian* (Fonds `#000000`, `#0A0A0C`, `#141417`, bordures `#232328`, accent or légal `#F8D448` et orange ambré `#FF8B00`).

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

## 3. Matrice de Correspondance des Patterns UI/UX

| Composant / Écran Mobile | Pattern Web Recommandé (Mobbin) | Rôle & Comportement Desktop / Tablette | Référence & Justification Mobbin |
| :--- | :--- | :--- | :--- |
| **Navigation Principale** (`main_tab_screen.dart` - BottomNav) | **ActivityBar + LeftSidebar** pliante | Barre latérale gauche persistante avec icônes 20px, badges de notification, et panneau dépliant avec arborescence hiérarchique. | *Mobbin Web Dashboard Navigation* : libère 100% de la hauteur verticale pour le contenu juridique. |
| **Recherche Globale** (`global_search_screen.dart`) | **Command Palette (Spotlight ⌘K) + Mega-Popover** | Fenêtre modale centrée avec champ de saisie auto-focalisé, filtres à facettes (Codes, Décrets, Jurisprudence), et navigation clavier (flèches + Entrée). | *Linear / Mobbin Search Spotlight* : recherche sub-seconde sans rechargement de page. |
| **Lecteur Juridique** (`legal_document_reader_screen.dart`) | **3-Pane Document Workspace** | Volet gauche : table des matières interactive (`Livre > Titre > Chapitre`) ; Volet central : texte aéré avec anchor-links par article ; Volet droit : métadonnées et boutons d'action (Copier, Citer, Favoris, PDF). | *Notion / GitHub Code View* : permet de lire le droit ivoirien tout en conservant la vue globale de la structure du Code. |
| **Simulateur Licenciement / STC** (`tool_detail_screen.dart`) | **Split-Screen Workbench** | Volet gauche : formulaire de saisie réactif (champs montants, dates, sélecteurs segmented) ; Volet droit : synthèse temps réel des indemnités avec graphiques et bouton d'export PDF. | *Stripe Dashboard / Mobbin Calculator Layout* : calcul instantané dès la frappe sans bouton "valider" intermédiaire. |
| **Filtres de Catalogue** (`FilterChips`, drawers) | **2-Column Filter Popover** | Popover flottant avec onglets verticaux de catégories (Domaines, Types de textes, Années) et cases à cocher avec compteurs de résultats dynamiques. | *Mobbin Filter Sheet Pattern* : compacité et clarté sur grands écrans sans encombrer le flux de lecture. |
| **Boîte à Outils & Favoris** (`box_screen.dart` - BoxDrawer) | **Quick-Access Slide-Over Panel (Drawer Droit)** | Tiroir latéral droit accessible en 1 clic ou raccourci `⌘B`, listant les articles épinglés, notes personnelles et simulations récentes. | *Mobbin Saved Collections Slide-over* : accès rapide aux favoris sans quitter le document actif. |
| **Paywall & Abonnements** (`premium_paywall.dart`) | **ProPaywallModal & Pricing Cards Stack** | Modale immersive avec basculeur Mensuel / Annuel (-20%), comparaison en tableau des fonctionnalités, et sélecteur d'onglets pour CinetPay (Mobile Money) et Stripe. | *Mobbin Pro Paywall* : taux de conversion maximal avec réassurance visuelle et transparence tarifaire. |
| **Détail d'Actualité** (`news_detail_screen.dart`) | **Editorial Long-Read Article View** | En-tête héro avec métadonnées (auteur, date, temps de lecture), typographie optimisée pour la lecture longue (police serif ou sans-serif lisible), table des matières sticky. | *Medium / Mobbin Article Screen* : confort de lecture optimal pour les professionnels du droit. |
| **Back-office Admin** (`admin_dashboard_screen.dart`) | **Responsive Admin Console Layout** | Sidebar dédiée, cartes KPI métriques avec sparklines d'évolution, tableau de données avec tri sur colonnes, pagination et actions groupées. | *Tailwind UI / Mobbin Admin Kit* : productivité accrue pour les gestionnaires de contenu juridique. |
| **Gestion des Raccourcis** (Inexistant sur mobile) | **ShortcutsModal (`?`)** | Modale affichant la grille des raccourcis clavier organisés par thématiques (Navigation, Lecture, Actions, Recherche). | *Figma / Mobbin Keyboard Cheatsheet* : adoption immédiate des habitudes de productivité desktop. |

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
