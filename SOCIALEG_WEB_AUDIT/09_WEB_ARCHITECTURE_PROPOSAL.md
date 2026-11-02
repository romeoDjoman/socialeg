# 09 — Proposition d'Architecture Technique pour Socialeg Web

Ce document définit l'architecture logicielle cible recommandée pour le développement de **Socialeg Web**, conçue pour garantir des performances optimales, une fidélité fonctionnelle totale par rapport à l'application mobile et une intégration harmonieuse du design system **Mobbin**.

---

## 1. Stack Technique Recommandée

| Couche | Technologie Retenue | Justification Technique |
| :--- | :--- | :--- |
| **Framework Frontend** | **Next.js 14+ (App Router)** ou **Vite + React 18+** | Next.js permet le rendu hybride (SSR pour l'indexation SEO des articles juridiques et actualités publiques, CSR pour le Workspace IDE interactif authentifié). Vite reste une alternative ultra-rapide si une pure SPA cliente est privilégiée. |
| **Langage** | **TypeScript 5.x** | Typage statique strict des 7 modèles de données juridiques (Livre, Titre, Chapitre, Section, Article, Actualité, Transaction). |
| **Design System & Styles** | **Mobbin Design Tokens (CSS)** + **Tailwind CSS** | Réutilisation directe des tokens formalisés (`mobbin-tokens.css`), garantissant l'identité visuelle *Mobbin Obsidian* sans dette technique. |
| **Composants Primitifs** | **Radix UI Primitives** | Composants accessibles (WAI-ARIA) sans style imposé : Dialog, Popover, Dropdown, Tooltip, Tabs, ScrollArea. |
| **Gestion d'État Global** | **Zustand 4.x** | Remplacement idéal des 14 `ChangeNotifier` Flutter (providers) par des stores légers, découplés et sans boilerplate. |
| **Gestion des Requêtes & Cache** | **TanStack Query (React Query v5)** | Gestion automatisée du cache, revalidation en arrière-plan (SWR), gestion des retries (Render 35s cold start) et synchronisation hors-ligne. |
| **Moteur Hors-Ligne & Base Client** | **Dexie.js (IndexedDB)** + **FlexSearch** | Stockage persistant de plusieurs centaines de Mo de textes juridiques et recherche plein-texte locale en < 10ms (équivalent de `sqflite` + FTS5). |
| **Formulaires & Validations** | **React Hook Form** + **Zod** | Performance de saisie maximale (sans re-renders inutiles) et schémas de validation stricts pour les simulateurs de calcul RH. |
| **Passerelles de Paiement** | **CinetPay Web SDK** + **@stripe/stripe-js** | CinetPay Seamless pour le Mobile Money en Côte d'Ivoire (Orange, MTN, Wave, Moov) et Stripe Elements pour les cartes bancaires. |
| **Moteur de Génération PDF** | **@react-pdf/renderer** | Rendu déclaratif de rapports de calcul d'indemnités (STC) haute définition avec mise en page juridique soignée. |
| **Animations & Transitions** | **Framer Motion** | Micro-interactions fluides, transitions de panneaux (sidebar collapse) et animations de cartes 3D aux standards Mobbin. |

---

## 2. Structure Modulaire du Projet (`socialeg_web`)

```text
socialeg_web/
├── public/
│   ├── brand/                # Logos Socialeg, favicon, icones PWA
│   └── fonts/                # Polices optimisées (Inter, SF Pro, serif juridique)
├── src/
│   ├── app/ (ou pages/)      # Routage applicatif
│   │   ├── (auth)/           # Routes d'authentification (/login, /register, /forgot)
│   │   ├── (workspace)/      # Espace de travail principal
│   │   │   ├── dashboard/    # Vue d'accueil
│   │   │   ├── legal/        # Explorateur juridique et lecteur 3 panneaux
│   │   │   ├── tools/        # Calculateurs et simulateurs RH
│   │   │   ├── news/         # Actualités juridiques
│   │   │   ├── analyses/     # Décryptages de doctrine
│   │   │   ├── lexicon/      # Dictionnaire juridique
│   │   │   └── settings/     # Paramètres et gestion d'abonnement
│   │   ├── admin/            # Back-office administration (/admin/news, /admin/stats)
│   │   └── layout.tsx        # Shell racine avec providers globaux
│   ├── components/
│   │   ├── mobbin/           # Composants du Design System Mobbin
│   │   │   ├── ActivityBar.tsx
│   │   │   ├── LeftSidebar.tsx
│   │   │   ├── TopHeader.tsx
│   │   │   ├── FilterPopover.tsx
│   │   │   ├── MultiColumnIndex.tsx
│   │   │   ├── CardStack3D.tsx
│   │   │   ├── ShortcutsModal.tsx
│   │   │   └── ProPaywallModal.tsx
│   │   ├── legal/            # Composants du lecteur juridique
│   │   │   ├── LegalReaderWorkspace.tsx
│   │   │   ├── TableOfContentsTree.tsx
│   │   │   ├── ArticleContentBlock.tsx
│   │   │   └── LegalMetaInspector.tsx
│   │   ├── tools/            # Composants des simulateurs
│   │   │   ├── STCWorkbench.tsx
│   │   │   ├── NoticeCalculator.tsx
│   │   │   └── LiveIndemnityPreview.tsx
│   │   └── ui/               # Primitives Radix stylisées (Button, Input, Badge, Toast)
│   ├── stores/               # Stores Zustand (miroirs des Providers Flutter)
│   │   ├── useAuthStore.ts
│   │   ├── useSubscriptionStore.ts
│   │   ├── useLegalResourceStore.ts
│   │   ├── useToolsStore.ts
│   │   ├── useNewsStore.ts
│   │   ├── useBoxStore.ts
│   │   └── useLexiconStore.ts
│   ├── services/             # Services d'infrastructure
│   │   ├── apiClient.ts      # Axios/Fetch avec interceptors et timeout 35s
│   │   ├── indexedDbService.ts # Couche Dexie.js pour le cache hors-ligne
│   │   ├── flexSearchEngine.ts # Moteur de recherche FTS local
│   │   ├── paymentService.ts # Intégration CinetPay Web & Stripe
│   │   └── pdfExportService.ts # Moteur de génération des fiches STC
│   ├── types/                # Déclarations TypeScript
│   │   ├── legal.ts
│   │   ├── user.ts
│   │   ├── tools.ts
│   │   └── payment.ts
│   └── styles/               # Stylesheets
│       ├── mobbin-tokens.css # Tokens de design (couleurs, rayons, ombres)
│       ├── mobbin-layout.css # Layouts de grille, panneaux et transitions
│       └── globals.css       # Réinitialisations et utilitaires
```

---

## 3. Stratégie de Gestion d'État et de Caching

```mermaid
flowchart TD
    UserAction["Interaction Utilisateur"] --> ZustandStore["Store Zustand (Local UI State)"]
    ZustandStore --> ReactQuery["React Query (Cache Réseau)"]
    
    ReactQuery -- Données en cache valide --> UI["Mise à jour Réactive UI"]
    ReactQuery -- Données manquantes / Stale --> ApiClient["ApiClient (HTTP 35s Timeout)"]
    
    ApiClient -- Succès 200 --> Backend["Backend Laravel / Strapi"]
    ApiClient -- Échec Réseau / Hors-Ligne --> DexieIndexedDB["IndexedDB (Dexie Cache Local)"]
    
    Backend --> IndexedDBPersist["Persistance Silencieuse Dexie"]
    IndexedDBPersist --> FlexSearchSync["Indexation Plein-Texte FlexSearch"]
    DexieIndexedDB --> UI
```

---

## 4. Prise en Compte des Spécificités Backend et Sécurité

1. **Atténuation du Démarrage à Froid (Cold Start Render)** :
   - Mise en place d'un intercepteur HTTP dans `apiClient.ts` détectant les requêtes initiales lentes.
   - Affichage d'un indicateur de progression non intrusif : *"Connexion sécurisée aux serveurs juridiques Socialeg..."* dès 2.5 secondes d'attente.
   - Timeout client étendu à 35 secondes avant de déclarer une erreur réseau.
2. **Authentification & Sessions** :
   - Stockage du JWT dans un cookie sécurisé ou `localStorage` avec synchronisation multi-onglets via l'événement `storage`.
   - Intercepteur de réponse interceptant le code `401 Unauthorized` pour inviter l'utilisateur à se reconnecter via une modale sans perdre son travail en cours.
3. **Protection des Données & Quotas Mobbin PRO** :
   - Implémentation d'un composant de barrière `ProGate` côté React masquant les articles au-delà du quota d'essai pour les utilisateurs non abonnés.
   - Les requêtes d'export PDF requièrent la validation du token JWT pour délivrer le flux de documents.

