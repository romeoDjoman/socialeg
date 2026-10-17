---
trigger: always_on
---

# SOCIALEG DESKTOP — Architecture Métier & PRD
### Document de référence pour l'IA Antigravity (Contexte d'ingénierie)
Version 1.1 — Août 2026

---

## 1. Vision produit & positionnement

**Socialeg** n'est pas un simple outil RH : c'est une infrastructure LegalTech destinée à devenir *« le Google du droit ivoirien »*, couplé à une boîte à outils universelle. La mission produit tient en quatre verbes : **Démocratiser, Digitaliser, Automatiser et Simplifier** l'accès à la législation et à la jurisprudence ivoiriennes.

**Cibles utilisateurs (persona élargi, non limité aux RH) :**
- Avocats & juristes — recherche rapide de textes, gestion de jurisprudence.
- DRH & dirigeants d'entreprise — conformité, automatisation des calculs sociaux.
- Étudiants en droit — apprentissage interactif, lexique intégré.

**Proposition de valeur du canal Desktop** : parmi les trois surfaces clientes (Web, Mobile Flutter, Desktop Electron), l'application Desktop cible l'usage professionnel intensif (8h/jour sur ordinateur) avec trois avantages différenciants : mode hors-ligne réel, mises à jour silencieuses, et immersion sans distraction marketing (contrairement au site web vitrine).

---

## 2. Architecture technique globale de l'écosystème

Socialeg repose sur une architecture **API-first** avec un backend unique consommé par trois clients :

| Couche | Techno | Rôle |
|---|---|---|
| Backend | Laravel + Filament | API REST centrale, panel admin, source de vérité des données juridiques |
| Mobile | Flutter | App iOS/Android, stockage local `sqflite` pour le hors-ligne terrain |
| Web | React (Next.js 14) + Tailwind + Lucide-react | Landing page publique + Web App (SaaS accessible navigateur) |
| **Desktop** | **React + Vite + Electron** | Wrapper natif macOS/Windows de la Web App, avec superpouvoirs natifs |

**Règle d'or de cohérence des données (« Superset Rule »)** : le client Desktop/Web doit disposer à minima de toutes les fonctionnalités et données du Mobile, et peut en proposer davantage (jamais l'inverse). Les interfaces TypeScript du frontend doivent être le miroir strict des `API Resources` Laravel et des modèles Flutter, afin de garantir zéro divergence de schéma entre les trois clients.

---

## 3. Architecture spécifique de l'application Desktop (Electron)

### 3.1 Séparation stricte Landing vs Workspace
L'application Desktop applique le standard SaaS (Notion, Slack, Figma) : séparation nette entre le **discours commercial** et **l'outil de travail**.

- **`LandingPage.jsx`** : page de conversion (accueil, pitch, boutons de téléchargement macOS/Windows), utilisée uniquement en contexte Web.
- **`WorkspaceApp.jsx`** (ex-`App.jsx`, renommé pour clarté architecturale) : cœur applicatif — IDE-style workspace, bibliothèque, outils, dashboard.
- **Détection d'environnement** : le point d'entrée `App.jsx` lit `navigator.userAgent`. Sur Electron, il **bypass** le routeur et affiche directement `WorkspaceApp` avec sa `TitleBar` custom. Sur Web, il utilise `BrowserRouter` (`react-router-dom`) pour gérer `/` (Landing) et `/app` (Workspace).
- **`TitleBar` sur-mesure** : composant affiché **uniquement** en version Desktop (Electron), avec `WebkitAppRegion: 'drag'` pour la zone déplaçable, masqué en Web où le navigateur possède déjà sa propre barre d'onglets.
- **Contexte global partagé** : `AppContext` reste enveloppé au niveau de `main.jsx`, garantissant que l'état applicatif fonctionne identiquement dans `WorkspaceApp` et `LandingPage`.

### 3.2 Design system partagé
Les tokens CSS (`--accent-color: #144B39`, `--bg-app`, `--bg-card`, `--bg-background`, `--foreground`, etc.) sont communs à toutes les surfaces, garantissant une transition visuelle transparente entre Web et Desktop, y compris pour le **mode sombre/clair natif** (respect du thème système macOS/Windows). Police : **Lexend Deca**. Style directeur : *Apple / Linear / Notion-Stripe Docs* — fonds très clairs (`#F5F5F7` ou blanc), coins très arrondis (`rounded-2xl`/`3xl`/`24px`/`32px`), bordures ultra-fines (`border-gray-200/60`), ombres douces (`shadow-sm`/`shadow-md`), densité d'information sans imagerie décorative superflue. Le détail complet de ce design system fait l'objet de la section 6 ci-dessous.

### 3.3 Les 3 superpouvoirs natifs (chantier prioritaire Desktop)
Ces trois axes constituent l'avantage compétitif structurel du client Desktop face à la concurrence LegalTech ouest-africaine :

1. **Mode hors-ligne réel (killer feature)** : contrairement au Web (dépendant d'internet), Electron donne accès au système de fichiers via Node.js. Objectif : base de données locale **SQLite**, symétrique du `sqflite` utilisé côté Flutter, permettant à un avocat de consulter ses textes de loi téléchargés en plein tribunal, sans WiFi.
2. **Auto-updater silencieux** : intégration d'`electron-updater` pour forcer la mise à jour en arrière-plan dès qu'une nouvelle version est publiée. Non négociable en LegalTech : consulter une loi obsolète est une faute professionnelle pour l'utilisateur.
3. **Deep Linking (`socialeg://`)** : un lien reçu par email (ex. nouvelle loi de finances) doit proposer « Ouvrir dans l'application Socialeg Desktop » plutôt que de forcer l'ouverture du navigateur.

### 3.4 Processus Electron — répartition des responsabilités
- **Main process** : gestion du cycle de vie de la fenêtre, `TitleBar` custom (frameless window), accès filesystem/SQLite, orchestration `electron-updater`, enregistrement du protocole `socialeg://`.
- **Renderer process** : `WorkspaceApp.jsx` — React/Vite, communication avec le Main process via IPC (`contextBridge` / `preload.js`) pour toute opération sensible (fichiers, DB locale), jamais d'accès direct à Node.js depuis le renderer pour raisons de sécurité.

---

## 4. PRD — Fonctionnalités métier par pôle

La roadmap produit est structurée en **6 pôles** de fonctionnalités à forte valeur ajoutée. L'app Desktop doit prioriser l'exposition complète de ces pôles (superset du Mobile).

### PÔLE 1 — Automatisation RH (Simulateurs) — *moteur de conversion Premium*
- Calculateur de solde de tout compte (salaire, congés, primes selon motif de départ).
- Simulateur d'indemnités de licenciement (ancienneté, salaire moyen, convention collective).
- Simulateur de retraite CNPS (âge, années de cotisation).
- Calculateur de congés payés (jours acquis/pris/restants, majorations ancienneté/médailles).
- Calculateur d'heures supplémentaires (majorations 15 %, 50 %, 75 %, 100 % selon le Code du travail ivoirien).

### PÔLE 2 — Génération d'actes (Smart Documents)
Formulaire court (≈5 champs) → génération PDF juridique prêt à signer :
- Générateur de contrats (CDI, CDD, stage, apprentissage).
- Pack procédure disciplinaire (demande d'explication, avertissement, mise à pied, licenciement).
- Générateur de règlement intérieur sur-mesure PME.
- Attestations obligatoires (certificat de travail, reçu pour solde de tout compte, attestation de congés).

### PÔLE 3 — Bibliothèque Juridique Augmentée (*Core Product*)
- Versioning des lois (« machine à remonter le temps » : voir un article tel qu'il était en 2018 vs sa version 2024).
- Conventions collectives intégrées, reliées aux lois générales par secteur (BTP, Commerce, Banque, Agriculture).
- Jurisprudence sociale ivoirienne (arrêts Cour de Cassation, cours d'appel d'Abidjan).
- Liaison automatique Loi ↔ Jurisprudence sous chaque article concerné.
- Recherche globale instantanée (raccourci **Cmd/Ctrl+K**), plus de 500 textes indexés.
- « Ma Boîte » : espace personnel de sauvegarde d'articles/jurisprudences favoris, synchronisé multi-appareils.

### PÔLE 4 — Conformité & Pilotage des risques
- Checklist d'audit social auto-diagnostic (déclarations CNPS, registres obligatoires, visites médicales).
- Calendrier social ivoirien avec alertes d'échéances (DIS, élections délégués, déclarations mensuelles CNPS).
- Alertes réformes en push (ex. revalorisation du SMIG).
- Suivi guidé des démarches administratives (visa de contrat expatrié, homologation rupture conventionnelle).

### PÔLE 5 — Intelligence artificielle & outils avancés
- Assistant IA / chatbot juridique entraîné exclusivement sur la base Socialeg, citant l'article exact en réponse.
- Lexique juridique interactif (survol de terme → définition contextuelle).
- Bouton « Expliquer en langage simple » pour vulgariser un article complexe.

### PÔLE 6 — Services Premium humains (Marketplace)
- Module « Poser une question à un expert » (ticketing avec réponse avocat/juriste sous 48h).
- Annuaire d'avocats spécialisés en droit social ivoirien.
- Webinaires & masterclasses certifiantes.

---

## 5. Règles d'ingénierie pour l'IA Antigravity

Ces contraintes doivent être respectées lors de toute évolution du code Desktop :

- **Ne jamais fusionner** les layouts `LandingPage.jsx` et `WorkspaceApp.jsx` ; ce sont deux arborescences de composants strictement indépendantes. Traiter un fichier à la fois pour éviter toute contamination de contexte.
- **Parité de données obligatoire** : toute nouvelle fonctionnalité doit d'abord vérifier l'existence de la ressource/API Laravel correspondante ; les types TypeScript doivent être générés/alignés sur les `API Resources` Laravel, jamais inventés côté frontend.
- **Sécurité Electron** : tout accès filesystem/SQLite doit passer par IPC (`preload.js` + `contextBridge`), jamais d'accès Node direct depuis le renderer.
- **Design tokens uniquement** : toute nouvelle UI doit consommer les variables CSS existantes (`--accent-color`, `--bg-app`, `--bg-card`) et respecter le style Apple Bento (rounded-3xl, Lexend, `#144B39`), sans redéfinir de couleurs en dur.
- **Verrouillage Premium** : les fonctionnalités des Pôles 1, 2, 5 et 6 doivent systématiquement intégrer un état visuel « verrouillé » (icône cadenas discrète) pour les utilisateurs non abonnés PRO.
- **Priorisation du chantier Desktop** : dans l'ordre, (1) SQLite offline, (2) `electron-updater`, (3) deep linking `socialeg://`, avant toute nouvelle fonctionnalité métier front-end.

---
