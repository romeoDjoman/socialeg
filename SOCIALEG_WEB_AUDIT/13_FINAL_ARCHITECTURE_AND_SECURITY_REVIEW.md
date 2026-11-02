# 13 — Revue Finale d'Architecture, Sécurité & Consolidation Technique

Ce document constitue la synthèse d'ingénierie définitive avant le lancement du développement de **Socialeg Web**. Il répond aux vulnérabilités identifiées dans l'architecture existante, clarifie le statut de chaque fonctionnalité, consolide les références de design et définit l'architecture cible sécurisée.

---

## 1. Analyse Approfondie de l'Architecture d'Abonnement et Sécurité

### A. Fonctionnement Réel du Backend Laravel
L'analyse approfondie du code source dans `socialeg_laravel/` a mis en lumière les mécanismes réels :
1. **Authentification** :
   - Basée sur **Laravel Sanctum** (`HasApiTokens`).
   - Le modèle `User` (`app/Models/User.php`) génère des tokens `plainTextToken` lors du login (`/auth/local`) et de l'inscription (`/auth/local/register`).
   - Les routes protégées utilisent le middleware `auth:sanctum`.
2. **Stockage et Source de Vérité du Statut d'Abonnement** :
   - Une colonne directe `subscriptionStatus` existe sur la table `users` (défaut : `'free'`).
   - Une table relationnelle `subscriptions` existe également (`user_id`, `plan`, `status`, `start_date`, `end_date`), mais **elle n'est requêtée par aucun contrôleur de contenu juridique**.
   - La source de vérité actuelle en base est uniquement le champ texte `users.subscriptionStatus`.
3. **Validation des Paiements** :
   - Côté Laravel, seule une route Stripe Webhook (`POST /api/stripe/webhook`) est implémentée (`SubscriptionController::webhook`), passant `subscriptionStatus` à `'premium'` lors de l'événement `checkout.session.completed`.
   - **Aucun endpoint CinetPay n'est codé dans Laravel** : les routes `/payments/initiate` et `/subscriptions/verify-payment` invoquées par le client mobile n'existent pas dans `routes/api.php`.
   - Côté mobile, `payment_service.dart` implémente `MockPaymentService` (délai artificiel de 2s), masquant l'absence d'intégration bancaire réelle.

### B. Vulnérabilités Majeures et Failles d'Accès Direct
> [!CAUTION]
> **Failles Critiques Constatées :**
> 1. **Accès Public Total aux Textes de Loi** : Les routes `/api/legal-articles` et `/api/legal-documents` sont déclarées sans middleware d'authentification.
> 2. **Ressource non censurée** : `LegalArticleResource.php` renvoie systématiquement `'content' => $this->content` intégral, sans vérifier si l'utilisateur est abonné ou même connecté. N'importe quel client peut aspirer 100% de la base juridique ivoirienne via un simple appel HTTP `GET`.
> 3. **Bypass Client dans Flutter** : `auth_provider.dart` (ligne 28) force `isSubscribed => true` en dur pour le développement, neutralisant le paywall mobile.

### C. Architecture d'Autorisation Serveur Recommandée (Sans modification destructive immédiate)
Pour que Socialeg Web soit sécurisé, le backend devra adopter l'architecture suivante :

```mermaid
flowchart TD
    Req["Requête Client GET /api/legal-articles/{id}"] --> MiddlewareSanctumOptional["Middleware Sanctum Optionnel (Identifie User si Token fourni)"]
    MiddlewareSanctumOptional --> Controller["LegalArticleController"]
    Controller --> CheckSubscription{"Vérification Droits :<br>Article Premium ET (User == null OU Subscription Inactive) ?"}
    
    CheckSubscription -- OUI (Visiteur ou Gratuit) --> TruncateContent["Tronquer 'content' à 250 car.<br>+ Flag 'isLocked: true'<br>+ 'previewNotice: Contenu réservé PRO'"]
    CheckSubscription -- NON (Abonné Actif ou Article Public) --> FullContent["Délivrer 'content' Intégral<br>+ Flag 'isLocked: false'"]
    
    TruncateContent --> JsonResponse["Réponse JSON Sécurisée"]
    FullContent --> JsonResponse
```

1. **Vérification de la table `subscriptions`** : Valider que `end_date >= now()` et `status == 'active'` plutôt que de se fier à une simple chaîne modifiable sur `User`.
2. **Troncature Côté Serveur** : Le texte complet ne doit **jamais** être transmis au navigateur d'un utilisateur non abonné.

---

## 2. Matrice de Clarification des Fonctionnalités et Dépendances Backend

| Domaine & Fonctionnalité | Statut Réel Mobile | Réutilisation Backend Existant ? | Action Requise sur le Backend |
| :--- | :---: | :---: | :--- |
| **Authentification (Login, Register)** | 🟢 Opérationnel | ✅ Réutilisable | Aucune (Endpoints `/auth/local` et `/register` fonctionnels). |
| **Profil Utilisateur & Avatar** | 🟢 Opérationnel | ✅ Réutilisable | `/users/me` et `/upload` fonctionnels. |
| **Session Démo Locale** | 🟢 Opérationnel | ℹ️ Client-only | Aucune (Emulation locale en cas d'indisponibilité réseau). |
| **Lecture des Codes & Lois** | 🟢 Opérationnel | ⚠️ Nécessite Évolution | Sécuriser `LegalArticleResource` avec troncature serveur des articles premium. |
| **Index & Sommaire Hiérarchique** | 🟢 Opérationnel | ✅ Réutilisable | `/document-nodes` opérationnel. |
| **Recherche Plein-Texte** | 🟢 Opérationnel | ✅ Réutilisable | Paramètre `query` sur `/legal-articles` et `/legal-documents` opérationnel. |
| **Lexique Juridique A-Z** | 🟢 Opérationnel | ⚠️ Partiel | Implémenter le contrôleur `LexiconController` s'il est requis en ligne (actuellement mocké en local sur mobile). |
| **Boîte à Favoris ("Ma Box")** | 🟢 Opérationnel (Local) | 🟡 Nécessite Dev | Créer la table `user_box_items` et le contrôleur pour la synchronisation cloud. |
| **Export PDF de Textes Légaux** | 🟢 Opérationnel | ℹ️ Client-only | Préférer la génération client via `@react-pdf/renderer` pour décharger le serveur. |
| **Catalogue Modèles & Fiches (`Tools`)** | 🟢 Opérationnel | ✅ Réutilisable | `/resources` opérationnel pour délivrer les fiches et modèles téléchargeables. |
| **Simulateur Licenciement STC** | 🔵 **Nouveau Web** | ℹ️ Client-only (Moteur JS) | Moteur de calcul réactif côté client (décret 96-200) ; pas d'obligation backend. |
| **Simulateur Préavis & Congés** | 🔵 **Nouveau Web** | ℹ️ Client-only (Moteur JS) | Moteur de calcul réactif côté client (décret 96-201). |
| **Barème SMIG & Heures Sup** | 🔵 **Nouveau Web** | ℹ️ Client-only | Données réglementaires intégrées au client Web. |
| **Paiement Stripe (Cartes Bancaires)** | 🟡 Partiel | 🟡 Nécessite Ajustement | Adapter `/subscription/checkout` ou implémenter PaymentIntent pour Stripe Elements. |
| **Paiement Mobile Money CinetPay** | 🟠 Simulé (Mock) | 🔴 Nécessite Dev Backend | **Indispensable pour la prod** : Créer l'endpoint d'initiation et le Webhook de notification CinetPay en Laravel. |
| **Back-Office CMS Actualités** | 🟡 Partiel | ✅ Réutilisable | `/news` supporte déjà les opérations de base. |
| **Gestion Utilisateurs Admin** | ❌ Inexistant | 🟡 Nécessite Dev | Filament Admin est déjà installé sur Laravel (`canAccessPanel`), à activer. |

---

## 3. Consolidation des Références Mobbin et Guide de Cohérence UI/UX

Afin d'éviter tout concept stylistique inventé et d'assurer une expérience conforme aux plateformes professionnelles réelles :

### A. Tableau des Références Réelles Documentées

| Domaine Fonctionnel Socialeg Web | Application de Référence | Écran & Flow Source | Patterns Clés Observés |
| :--- | :--- | :--- | :--- |
| **Shell & Navigation Globale** | **Linear Web** | Workspace Desktop Shell | ActivityBar fixe **56px**, LeftSidebar rétractable **240px** (`⌘B`), bordures fines `#232328`, fond `#0A0A0C`. |
| **Workspace Juridique (Lecteur)** | **Notion Web** / **GitHub Docs** | Multi-pane Documentation | Volet gauche 280px (arborescence des chapitres), colonne de lecture aérée 720px max, panneau droit 300px pour métadonnées et actions. |
| **Recherche Plein-Texte Universelle** | **Linear** / **Raycast Web** | Command Palette (`⌘K`) | Modale centrée 640px avec navigation clavier, surlignage des correspondances et filtres par puces. |
| **Simulateurs RH (Split-Screen)** | **Stripe Dashboard** / **Calconic** | Financial Calculators | Formulaire 50% gauche, carte de synthèse dynamique collante (*sticky*) 50% droite avec mise à jour en direct sans bouton "soumettre". |
| **Filtres de Catalogue** | **Mobbin Web (`mobbin.com`)** | Filter Sheet Popover | Popover compact 440px avec 2 colonnes (catégories 140px à gauche, options cochables à droite). |
| **Boîte à Outils (Favoris & Notes)** | **Linear** | Slide-Over Drawer | Tiroir latéral droit coulissant 380px avec animation fluide 250ms, sans rechargement de page. |
| **Paywall & Grille Tarifaire** | **Mobbin Web (`mobbin.com`)** | Pro Upgrade Modal | Modale 780px avec sélecteur Mensuel / Annuel (-20%), liste de bénéfices cochés et cartes de prix contrastées. |
| **Actualités & Doctrine Juridique** | **Substack** / **Medium** | Long-read Editorial View | Colonne de texte 680px centrée, interligne 1.65, police serif/sans-serif soignée et table des matières sticky. |
| **Console d'Administration** | **Tailwind UI / Tremor** | Analytics & Content Admin | Grille de métriques KPI, tableau avec pagination, filtres par statut et éditeur Markdown double-panneau. |

### B. Règles Visuelles d'Homogénéité pour Socialeg Web
1. **Couleurs de Fond & Surfaces** :
   - Fond d'application : `#000000` (Fond noir pur).
   - Surfaces de navigation (ActivityBar, Sidebars) : `#0A0A0C`.
   - Surfaces de cartes et conteneurs : `#141417`.
   - Bordures universelles : `1px solid #232328`.
   - Accent institutionnel légal : Or juridique `#F8D448` et Ambre `#FF8B00`.
2. **Ergonomie Clavier Prioritaire** :
   - `⌘K` ou `Ctrl+K` : Ouvre la recherche universelle partout.
   - `⌘B` ou `Ctrl+B` : Replie/déplie la barre latérale.
   - `?` : Ouvre la modale des raccourcis clavier.
   - `Esc` : Ferme tout popover, tiroir ou modale active.

---

## 4. Mesures de Protection des Données Sensibles et Secrets

1. **Suppression des Identifiants en Clair** :
   - Le mot de passe de test qui figurait en clair dans `11_AUDIT_COVERAGE.md` a été **strictement supprimé et masqué**.
   - Aucun token ou secret réel n'est exposé dans le dossier `SOCIALEG_WEB_AUDIT/`.
2. **Vérification du Dépôt Git** :
   - Le fichier `socialeg_laravel/.env` est bien ignoré par Git via `.gitignore`.
   - Seuls les gabarits `.env.example` sont versionnés.
3. **Recommandations de Sécurité Opérationnelle** :
   - Les clés `STRIPE_SECRET`, `STRIPE_WEBHOOK_SECRET` et les futures clés marchandes `CINETPAY_APIKEY` doivent être injectées exclusivement via les variables d'environnement sécurisées de la plateforme d'hébergement (Render / Vercel), jamais commitées dans le code.

---

## 5. Spécification de l'Architecture Cible Définitive pour Socialeg Web

```text
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   SOCIALEG WEB (FRONTEND)                                   │
├───────────────────────────────┬───────────────────────────────┬─────────────────────────────┤
│      INTERFACE & LAYOUT       │         DESIGN SYSTEM         │     GESTION D'ÉTAT & CACHE  │
│  - ActivityBar (56px)         │  - mobbin-tokens.css          │  - Zustand Stores           │
│  - LeftSidebar (240px)        │  - Radix Primitives           │    (Auth, Legal, Tools, Box)│
│  - Workspace 3 Panneaux       │  - Tailwind CSS               │  - TanStack Query v5        │
│  - Split-Screen Workbench     │  - Framer Motion              │  - Dexie.js (IndexedDB)     │
│  - Command Palette (⌘K)       │                               │  - FlexSearch (Client FTS)  │
├───────────────────────────────┴───────────────────────────────┴─────────────────────────────┤
│                                      SERVICES FRONTEND                                      │
│  - ApiClient (Axios avec timeout 35s, gestion 401 et retry)                                │
│  - PdfExportService (@react-pdf/renderer vectoriel client)                                  │
│  - PaymentClient (SDK CinetPay Seamless Web + @stripe/react-stripe-js)                      │
└──────────────────────────────────────────────┬──────────────────────────────────────────────┘
                                               │ HTTPS / REST (JSON)
                                               ▼
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   SOCIALEG BACKEND (LARAVEL)                                │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│  - Routes Publiques : /auth/*, /domains, /news, /settings                                   │
│  - Routes Juridiques avec Troncature Serveur : /legal-articles, /legal-documents            │
│  - Routes Authentifiées (auth:sanctum) : /users/me, /user-box-items, /export/*              │
│  - Passerelles de Paiement : /subscription/checkout (Stripe), /payments/initiate (CinetPay)│
│  - Webhooks Asynchrones : /stripe/webhook, /cinetpay/webhook                                │
│  - Administration : Filament Admin Panel (/admin) sécurisé par rôle super_admin             │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 6. Décisions Fermes, Points Ouverts et Prérequis de Démarrage

### Décisions Confirmées :
1. **Approche UI/UX** : Socialeg Web sera un **Workspace IDE Desktop-First**, exploitant les composants modulaires Mobbin et les raccourcis clavier (`⌘K`, `?`), avec adaptabilité tablette et mobile.
2. **Moteur Hors-Ligne & FTS Web** : Remplacement de SQLite par **IndexedDB (`Dexie.js`)** pour la persistance locale et **`FlexSearch`** pour la recherche instantanée client.
3. **Simulateurs RH** : Développement d'un module interactif complet (STC Décret 96-200, Préavis Décret 96-201, Congés payés) en mode Split-Screen Workbench.
4. **Génération PDF** : Exécutée côté client avec `@react-pdf/renderer` pour un rendu immédiat et net sans solliciter le CPU du serveur.

### Points Ouverts (Arbitrages Métier Requis) :
1. **Calendrier du Backend CinetPay** : Le paiement Mobile Money en production nécessite l'implémentation de la route d'initiation et du webhook CinetPay côté Laravel. En attendant, un mode bac à sable (*sandbox*) ou Stripe Checkout peut être déployé en Phase 1.
2. **Hébergement Backend** : Pour éliminer le cold start de 35s de Render gratuit, le passage à un conteneur Starter ($7/mois) reste la recommandation technique officielle. À défaut, l'UI Web affichera un écran d'attente pédagogique.

---

> [!IMPORTANT]
> **Statut de l'Audit : CONSOLIDÉ ET VERROUILLÉ.**
> Aucune ligne de code de `socialeg_web` n'a été rédigée.
> Ce document est consigné dans `SOCIALEG_WEB_AUDIT/13_FINAL_ARCHITECTURE_AND_SECURITY_REVIEW.md`.
> **J'attends votre validation finale pour lancer la Phase 1 d'implémentation.**

