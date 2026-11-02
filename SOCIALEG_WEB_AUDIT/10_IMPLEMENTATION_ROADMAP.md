# 10 — Feuille de Route d'Implémentation de Socialeg Web

Ce document structure le plan de déploiement par phases successives pour le développement de **Socialeg Web**, en établissant les dépendances, jalons de livraison et critères d'acceptation rigoureux.

---

## 1. Vue d'Ensemble des Phases de Développement

```mermaid
flowchart LR
    P1["Phase 1: Socle & Shell Mobbin"] --> P2["Phase 2: Auth & Profils"]
    P2 --> P3["Phase 3: Lecteur Juridique 3 Panneaux"]
    P3 --> P4["Phase 4: Recherche ⌘K & FTS Index"]
    P4 --> P5["Phase 5: Simulateurs RH & STC"]
    P5 --> P6["Phase 6: Paiement CinetPay & Stripe"]
    P6 --> P7["Phase 7: Export PDF & Boîte à Favoris"]
    P7 --> P8["Phase 8: Actualités & Back-Office Admin"]
    P8 --> P9["Phase 9: PWA, Hors-ligne & Recette"]
```

---

## 2. Découpage Détaillé par Phase

### Phase 1 — Socle Technique, Outillage & Shell Applicatif Mobbin
* **Objectifs** :
  - Finaliser l'initialisation de l'environnement Web avec TypeScript, Tailwind et les tokens Mobbin.
  - Mettre en place le Layout applicatif universel : `ActivityBar` (56px), `LeftSidebar` dépliante (240px), en-tête avec barre de recherche et indicateurs.
  - Intégrer la modale des raccourcis clavier (`ShortcutsModal` activée par la touche `?`).
* **Livrables** : Shell applicatif responsive et interactif aux standards du design system *Mobbin Obsidian*.
* **Critères d'acceptation** : Navigation fluide entre les onglets vides, repliement sans saccade de la barre latérale, prise en charge des raccourcis clavier de base (`⌘B`, `?`).

---

### Phase 2 — Système d'Authentification, Profils & Sécurité
* **Objectifs** :
  - Implémenter les pages `/auth` (Connexion, Inscription, Réinitialisation de mot de passe).
  - Gestion des 4 types de profils (Particulier, Étudiant, Avocat/Juriste, Entreprise/RH).
  - Gestion du stockage sécurisé des tokens JWT, intercepteur HTTP avec détection 401 et renouvellement silencieux.
  - Implémentation du mode démo offline certifié (`demo.client@socialeg.ci`).
* **Livrables** : Store `useAuthStore`, formulaires avec validation Zod, routes protégées par `AuthGuard`.
* **Critères d'acceptation** : Connexion réelle sur le backend distant et connexion instantanée de démo si serveur hors-ligne.

---

### Phase 3 — Moteur de Données Juridiques & Lecteur 3 Panneaux
* **Objectifs** :
  - Développer l'explorateur de codes officiels ivoiriens (`/legal`).
  - Développer le composant maître **Workspace Juridique 3 Panneaux** :
    - Volet gauche : Arborescence complète (`Livre > Titre > Chapitre > Section > Article`).
    - Volet central : Rendu typographique aéré des articles avec virtualisation pour les codes volumineux (> 500 articles).
    - Volet droit : Inspecteur de métadonnées, dates d'application, textes modificateurs et boutons d'action rapide.
  - Gestion des ancres d'articles avec surlignage visuel lors des permaliens.
* **Livrables** : `LegalReaderWorkspace`, `TableOfContentsTree`, `ArticleCard`, `useLegalResourceStore`.
* **Critères d'acceptation** : Défilement fluide à 60 FPS même sur le Code du Travail intégral, ancrage direct par URL (`/legal/travail/code-travail#art-14`).

---

### Phase 4 — Recherche Universelle Plein-Texte & Command Palette (⌘K)
* **Objectifs** :
  - Implémenter la palette de commande globale `⌘K` (Spotlight).
  - Intégrer `Dexie.js` pour stocker localement les articles et `FlexSearch` pour la recherche FTS client sub-15ms.
  - Mettre en place le popover de filtres multi-colonnes (filtrage par domaine, type d'acte, année).
* **Livrables** : `CommandPaletteSpotlight`, `FilterPopover`, service `flexSearchEngine`.
* **Critères d'acceptation** : Résultats instantanés dès la 2ème lettre tapée, tolérance aux accents et cédilles, raccourcis flèches clavier fonctionnels.

---

### Phase 5 — Suite de Calculateurs RH & Simulateur de Licenciement (STC)
* **Objectifs** :
  - Développer le **Split-Screen Workbench** pour les simulateurs :
    - Simulateur d'Indemnité de Licenciement et Solde de Tout Compte (STC).
    - Simulateur de Préavis conventionnel.
    - Simulateur d'Indemnité de Congés payés.
    - Barème interactif du SMIG ivoirien (60 000 à 75 000 FCFA) et calcul des heures supplémentaires (+15%, +50%, +75%, +100%).
  - Calcul dynamique en direct sans rechargement de page.
* **Livrables** : `STCWorkbench`, `NoticeCalculator`, `LeaveCalculator`, `useToolsStore`.
* **Critères d'acceptation** : Conformité mathématique et juridique absolue avec les décrets n° 96-200 et n° 96-201.

---

### Phase 6 — Monétisation, Paywall & Passerelles de Paiement Ivoiriennes
* **Objectifs** :
  - Intégrer la modale `ProPaywallModal` Mobbin avec switch Mensuel / Annuel.
  - Intégrer le SDK Web **CinetPay Seamless** pour les paiements locaux en FCFA (Orange Money, MTN MoMo, Wave, Moov Money).
  - Intégrer **Stripe Elements** pour les paiements par carte bancaire (Visa/Mastercard).
  - Polling de vérification de transaction et mise à jour en temps réel du statut `isSubscribed`.
* **Livrables** : `ProPaywallModal`, `paymentService`, `useSubscriptionStore`.
* **Critères d'acceptation** : Validation du flux de paiement complet jusqu'à la boîte de dialogue de succès et déverrouillage instantané des fonctionnalités PRO.

---

### Phase 7 — Génération de Rapports PDF & Boîte à Outils Personnelle
* **Objectifs** :
  - Mettre en place le moteur de génération PDF côté client avec `@react-pdf/renderer`.
  - Conception de la fiche officielle de synthèse STC (avec logo Socialeg, en-tête institutionnel, détail des tranches de calcul et mentions légales).
  - Développer le panneau latéral de la boîte à outils (`BoxDrawer` / `/workspace/box`) pour gérer les articles favoris et l'historique des calculs.
* **Livrables** : `PdfExportService`, `BoxSlideOver`, `useBoxStore`.
* **Critères d'acceptation** : Téléchargement direct d'un PDF vectoriel net et imprimable en 1 clic.

---

### Phase 8 — Actualités Juridiques, Analyses & Back-Office d'Administration
* **Objectifs** :
  - Développer le catalogue d'actualités et le lecteur long-format.
  - Développer l'espace d'analyse doctrinale avec mise en avant des experts.
  - Construire la console d'administration sécurisée `/admin` :
    - Tableau de bord des statistiques d'utilisation.
    - Liste de gestion des articles.
    - Éditeur Markdown enrichi en double-panneau avec aperçu en temps réel.
* **Livrables** : Module `/news`, `/analyses`, `/admin`, `useNewsStore`.
* **Critères d'acceptation** : Édition et publication d'actualités réservées exclusivement aux utilisateurs avec privilèges d'administration.

---

### Phase 9 — Mode Hors-Ligne PWA, Audit d'Accessibilité & Recette Finale
* **Objectifs** :
  - Configuration du Service Worker PWA pour l'accès hors-ligne complet.
  - Synchronisation bidirectionnelle du cache IndexedDB.
  - Audit d'accessibilité (contraste des couleurs, navigation clavier, attributs ARIA).
  - Tests de régression fonctionnelle comparatifs avec Socialeg Mobile.
* **Livrables** : Manifest PWA, Service Worker, rapport de recette de conformité 100%.
* **Critères d'acceptation** : L'application web démarre et permet la consultation des codes juridiques même sans connexion internet (après un premier chargement).

