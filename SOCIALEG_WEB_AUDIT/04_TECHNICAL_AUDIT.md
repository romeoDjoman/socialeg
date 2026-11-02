# ⚙️ 04_TECHNICAL_AUDIT.md
## Audit Technique Approfondi & Architecture Backend de Socialeg Mobile

**Date de réalisation :** 2 Novembre 2026  
**Source analysée :** Couche Core, Services, Contextes et Endpoints de `socialeg_mobile/`  
**Objectif :** Examiner l'ensemble des mécanismes techniques, flux de données, protocoles de synchronisation, sécurité et intégrations tierces pour guider l'architecture de Socialeg Web.

---

### 1. Architecture Frontend Mobile (Flutter / Provider)

L'application repose sur un modèle d'architecture réactive articulé autour du package `provider` (version `6.1.1`) :

```
                  ┌─────────────────────────────────────┐
                  │          MultiProvider              │
                  │ (14 ChangeNotifierProviders racines)│
                  └──────────────────┬──────────────────┘
                                     │
           ┌─────────────────────────┼─────────────────────────┐
           ▼                         ▼                         ▼
┌─────────────────────┐   ┌─────────────────────┐   ┌─────────────────────┐
│  AuthStateProvider  │   │LegalResourceProvider│   │SubscriptionProvider │
│ (Session JWT, User) │   │ (Arborescence Codes)│   │ (Paiements, Statut) │
└──────────┬──────────┘   └──────────┬──────────┘   └──────────┬──────────┘
           │                         │                         │
           ▼                         ▼                         ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                          ApiClient (Centralisé)                         │
│  - Injection automatique Authorization: Bearer <JWT>                    │
│  - Timeout 35s avec détection de mise en veille serveur (Render)        │
│  - Gestion centralisée des SocketException (hors-ligne)                 │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
      ┌─────────────────────────────────────────────────────────────┐
      │               Backend REST Hybride Laravel / Strapi         │
      │    Base URL : https://socialeg-backend-laravel.onrender.com │
      └─────────────────────────────────────────────────────────────┘
```

---

### 2. Inventaire Exhaustif des 14 Providers (`contexts/`)

| Provider | Fichier | Rôle & Responsabilité Métier | Persistance Associée |
| :--- | :--- | :--- | :--- |
| **`AuthStateProvider`** | `auth_provider.dart` | Session utilisateur, login, register, refresh profil, rôles, déconnexion | `FlutterSecureStorage` + `SharedPreferences` |
| **`LegalResourceProvider`**| `legal_resource_provider.dart` | Chargement des documents juridiques, désérialisation de l'arborescence (Livre -> Article), sélection de nœud | Cache SQLite (`OfflineService`) |
| **`ResourceProvider`** | `resource_provider.dart` | Domaines juridiques de premier niveau (Travail, Prévoyance), icônes et couleurs | Mémoire + API |
| **`NewsProvider`** | `news_provider.dart` | Flux d'actualités, pagination, filtrage par tag et détail d'actualité | Mémoire + API |
| **`AnalysisProvider`** | `analysis_provider.dart` | Décryptages juridiques de fond, fiches d'auteurs, vérification du statut premium | Mémoire + API |
| **`MagazineProvider`** | `magazine_provider.dart` | Éditions périodiques de revues juridiques, numéros trimestriels, URLs PDF | Mémoire + API |
| **`ToolsProvider`** | `tools_provider.dart` | Simulateurs RH (STC, préavis, licenciement), modèles de contrats téléchargeables | Mémoire + API |
| **`BoxProvider`** | `box_provider.dart` | Gestion des signets et favoris de l'utilisateur ("Ma Box") à travers 6 types d'entités | API Sync `/user-box-items` + local |
| **`GlobalSearchProvider`** | `global_search_provider.dart`| Orchestration de requêtes de recherche parallèles avec debounce 500ms sur 5 endpoints | Mémoire |
| **`LexiconProvider`** | `lexicon_provider.dart` | Dictionnaire des termes juridiques ivoiriens, recherche et définitions | Mémoire + API |
| **`ExpertProvider`** | `expert_provider.dart` | Répertoire des juristes, avocats et consultants rédacteurs | Mémoire + API |
| **`NotificationsProvider`**| `notifications_provider.dart`| Historique des alertes reçues, compteur de non-lues, marquage lu | Mémoire + API |
| **`SubscriptionProvider`** | `subscription_provider.dart` | Orchestration des paiements Mobile Money (CinetPay) et Cartes (Stripe) | API Backend |
| **`ArticleProvider`** | `article_provider.dart` | Gestion unitaire d'affichage et formatage d'un article de loi | Mémoire |

---

### 3. Inventaire des Services Métier & Infrastructure (`core/services/`)

1. **`ApiClient` (`api_client.dart`) :**
   - Wrapper sur `http.Client`.
   - Intercepteur d'en-têtes injectant systématiquement `'ngrok-skip-browser-warning': 'true'`, `'Accept': 'application/json'` et `'Authorization': 'Bearer <token>'`.
   - Timeout étendu à **35 secondes** pour pallier la mise en veille automatique des conteneurs Render (*Free tier cold-start*).
   - Détection des codes HTTP 401 pour déclencher l'invalidation de la session.

2. **`OfflineService` (`offline_service.dart`) :**
   - Base de données SQLite locale `socialeg_offline.db` (version 2).
   - Table `cached_documents` : stockage de la structure JSON du document, hash de version (`version_hash`), horodatage et indicateur d'obsolescence (`is_stale`).
   - Table virtuelle **FTS5** `articles_fts` avec tokenizer `unicode61 remove_diacritics 1` pour permettre une recherche plein-texte ultra-rapide et insensible aux accents sur l'ensemble des articles stockés localement.

3. **`PdfService` (`pdf_service.dart`) :**
   - Utilise les librairies `pdf` et `printing`.
   - Génération de documents PDF au format A4 avec en-tête officiel "SOCIALEG", titre du document, table des matières et articles formatés.
   - Partage via la passerelle système `Printing.sharePdf()`.

4. **`PaymentService` (`payment_service.dart`) :**
   - Définit l'interface abstraite `PaymentGateway` et le mock `MockPaymentService`.
   - Énumération `PaymentMethod` : `orangeMoney`, `mtnMoMo`, `wave`, `visaCard`, `mastercard`.

5. **`PushNotificationService` (`push_notification_service.dart`) :**
   - Intégration avec `firebase_messaging`.
   - Enregistrement du token FCM auprès du backend pour l'envoi ciblé d'alertes légales.

6. **`UserPreferencesService` (`user_preferences_service.dart`) :**
   - Gestion du mode sombre / clair.
   - Taille de police du lecteur de textes (12 à 24 pt).
   - Historique des documents récemment consultés.
   - Compteur de consultations réussies pour le déclenchement de la modale d'avis Store (`review_prompt_shown`).

7. **`AnalyticsService` (`analytics_service.dart`) :**
   - Traçage des consultations de documents et déclenchement d'événements clés.

---

### 4. Cartographie Complète des Endpoints Backend (`ApiConstants` vs `socialeg_laravel`)

Le code Flutter cible :
`https://socialeg-backend-laravel.onrender.com/api`

> [!WARNING]
> **Divergence Critique constatée entre l'App Mobile et le Backend Laravel :**
> L'analyse du fichier `socialeg_laravel/routes/api.php` montre que les endpoints `/payments/initiate`, `/subscriptions/subscribe` et `/subscriptions/verify-payment` déclarés dans `ApiConstants.dart` **ne sont pas définis dans le backend Laravel local**. Le backend Laravel actuel n'expose que `/subscription/checkout` (session Stripe Checkout hébergée) et `/stripe/webhook`.
> De plus, les routes `/legal-articles` et `/legal-documents` sont entièrement publiques côté serveur sans aucun middleware d'authentification ni contrôle d'abonnement.

| Endpoint (ApiConstants) | Méthode | Rôle & Usage Prévu | Statut dans `socialeg_laravel/routes/api.php` |
| :--- | :--- | :--- | :--- |
| `/auth/local` | `POST` | Authentification utilisateur (e-mail/pseudo + mot de passe) | ✅ Présent (`AuthController::login`) |
| `/auth/local/register` | `POST` | Inscription avec profil professionnel et numéro CI | ✅ Présent (`AuthController::register`) |
| `/domains` | `GET` | Liste des domaines du droit (Droit du travail, Prévoyance sociale) | ✅ Présent (`DomainController::index`) |
| `/legal-documents` | `GET` | Liste des textes légaux avec filtres par domaine et pagination | ✅ Présent (Public, sans auth) |
| `/legal-documents/:id` | `GET` | Détail d'un texte avec arborescence complète | ✅ Présent (Public, sans auth) |
| `/legal-articles` | `GET` | Recherche directe dans les articles unitaires | ✅ Présent (Public, sans auth) |
| `/legal-documents/:id/export/pdf` | `GET` | Export binaire PDF du document | ✅ Présent (`auth:sanctum`) |
| `/news` | `GET` | Fil d'actualités et publications administratives | ✅ Présent (`NewsController::index`) |
| `/resources` | `GET` | Outils pratiques, fiches et modèles téléchargeables | ✅ Présent (`ResourceController::index`) |
| `/analyses` | `GET` | Articles de doctrine, décryptages d'experts et revues | ✅ Présent (`AnalysisController::index`) |
| `/experts` | `GET` | Profils des contributeurs juridiques certifiés | ✅ Présent (`ExpertController::index`) |
| `/users/me` | `GET`, `PUT` | Profil complet de l'utilisateur et statut d'abonnement | ✅ Présent (`auth:sanctum`) |
| `/payments/initiate` | `POST` | Initialisation de paiement Mobile Money via CinetPay | ❌ **Non défini dans Laravel** |
| `/subscriptions/subscribe`| `POST` | Création de PaymentIntent Stripe pour paiement par carte | ❌ **Non défini dans Laravel** |
| `/subscriptions/verify-payment` | `POST` | Vérification de transaction et activation d'abonnement | ❌ **Non défini dans Laravel** |
| `/subscription/checkout` | `POST` | Création de session Stripe Checkout hébergée | ✅ Présent (`SubscriptionController::createCheckoutSession`) |
| `/stripe/webhook` | `POST` | Webhook de réception des paiements Stripe | ✅ Présent (Public) |

---

### 5. Schéma de Données & Relations Clés

```
┌─────────────────┐       1:N       ┌─────────────────────┐
│  LegalDocument  ├─────────────────┤    DocumentNode     │
│  - id           │                 │  (Livre / Titre)    │
│  - title        │                 └──────────┬──────────┘
│  - type         │                            │ 1:N
│  - status       │                            ▼
│  - isPremium    │                 ┌─────────────────────┐
└─────────────────┘                 │    DocumentNode     │
                                    │(Chapitre / Section) │
                                    └──────────┬──────────┘
                                               │ 1:N
                                               ▼
                                    ┌─────────────────────┐
                                    │    LegalArticle     │
                                    │  - id               │
                                    │  - number (Art 14.1)│
                                    │  - content (Texte)  │
                                    │  - notes / jurisp.  │
                                    └─────────────────────┘
```

---

### 6. Distinction Réel vs Simulé / Prévu

1. **Réellement Opérationnel :**
   - Moteur de lecture interactif arborescent avec sommaire synchronisé.
   - Système complet d'authentification JWT avec stockage sécurisé et rafraîchissement.
   - Sauvegarde et suppression dans "Ma Box" avec synchronisation locale et REST.
   - Recherche globale avec debouncing et requêtes HTTP parallèles.
   - Moteur offline SQLite avec table FTS5 et mise en cache des structures JSON.
   - Génération de documents PDF multipages avec table des matières pour les textes de loi.
   - Session démo locale certifiée (`demo.client@socialeg.ci`) fonctionnant sans connexion.

2. **Simulé ou Dépendant de Conditions Particulières :**
   - **Mode Test Abonnement :** Dans `AuthStateProvider`, le getter `isSubscribed` retourne actuellement `true` en dur (`bool get isSubscribed => true; // Bypass subscription check for development/testing`).
   - **Paiement Mock :** `MockPaymentService` dans `payment_service.dart` simule un succès après 2 secondes.
   - **Endpoints de paiement Mobile Money :** `/payments/initiate` et `/subscriptions/subscribe` ne sont pas encore reliés au backend Laravel local.
   - **Notifications Push :** Nécessitent un appareil physique avec Google Play Services ou compte Apple Developer.

