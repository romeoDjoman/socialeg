# SOCIALEG WEB — RAPPORT D'AUDIT GLOBAL DE LA PHASE 2B
## Abonnements, Passerelles de Paiement, Cybersécurité des Contenus Premium et Expérience UI/UX

**Projet :** Socialeg Web & Socialeg API (Laravel 11 / Sanctum / PostgreSQL)  
**Date d'audit :** 3 Novembre 2026  
**Expertises mobilisées :**
- Architecte Logiciel Senior (Backend Laravel, Frontend React & Intégrations)
- Expert Cybersécurité & Conformité (Auth, Abonnements, Paiements & Protection des Actifs Juridiques)
- Senior Product Designer & Expert UI/UX (Design System Mobbin, Ergonomie, Responsive & Vitrine Interactive)

**Statut :** **AUDIT STRICTEMENT LECTURE SEULE — AUCUN FICHIER CODE MODIFIÉ**

---

## 1. Résumé Exécutif

L'audit approfondi mené sur l'ensemble de la pile technique (Backend Laravel 11, Base de données PostgreSQL, Frontend Socialeg Web React/Vite et Application Flutter) révèle **deux succès majeurs**, mais également **plusieurs failles architecturales et de sécurité critiques** qui doivent être impérativement assainies avant l'ouverture commerciale de la plateforme :

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                         SYNTHÈSE DE L'AUDIT PHASE 2B                         │
├──────────────────────────┬──────────────┬────────────────────────────────────┤
│ Domaine                  │ Évaluation   │ Constat Principal                  │
├──────────────────────────┼──────────────┼────────────────────────────────────┤
│ 1. Abonnements Backend   │  CRITIQUE   │ Table `subscriptions` vide (0 ligne)│
│                          │              │ Source de vérité = simple colonne  │
│                          │              │ `users.subscriptionStatus` sans date│
├──────────────────────────┼──────────────┼────────────────────────────────────┤
│ 2. Paiement Stripe       │ ⚠️ PARTIEL    │ Webhook non idempotent, clés .env  │
│                          │              │ absentes, pas d'écriture en base   │
├──────────────────────────┼──────────────┼────────────────────────────────────┤
│ 3. Paiement CinetPay     │  FICTIF     │ 0 route dans Laravel, simulation   │
│                          │              │ purement locale côté Flutter       │
├──────────────────────────┼──────────────┼────────────────────────────────────┤
│ 4. Protection Premium    │  CRITIQUE   │ Contenu intégral servi à tout le   │
│                          │ (FUITE DATA) │ monde sans auth (0 contrôle API)   │
├──────────────────────────┼──────────────┼────────────────────────────────────┤
│ 5. Frontend Paywall      │ ⚠️ SIMULÉ    │ Modale Pro décorative (onClose),   │
│                          │              │ aucun appel de checkout            │
├──────────────────────────┼──────────────┼────────────────────────────────────┤
│ 6. Expérience UI/UX      │  À OPTIMISER│ Marges latérales trop faibles,     │
│                          │              │ Section 2 (mockups iOS) incohérente│
│                          │              │ avec le reste du design Web        │
└──────────────────────────┴──────────────┴────────────────────────────────────┘
```

---

## 2. Architecture Actuelle du Système

```mermaid
flowchart TD
    subgraph Frontend["Frontend Socialeg Web"]
        UI["Landing Page / MobbinNavbar"]
        Store["useAuthStore (isPremium)"]
        ProModal["MobbinProModal (Tarifs 6 500 FCFA)"]
        Services["apiClient / authService / userService"]
    end

    subgraph Backend["Backend Laravel 11 API"]
        Routes["routes/api.php"]
        SubCtrl["SubscriptionController"]
        ArtCtrl["LegalArticleController"]
        ResCtrl["ResourceController"]
        ExpCtrl["ExportController (PDF/Docx)"]
    end

    subgraph Database["Base de Données PostgreSQL"]
        ColUser["users.subscriptionStatus ('free' / 'active')"]
        SubTable["subscriptions (VIDE : 0 enregistrement)"]
        PayTable["payments (VIDE : 0 enregistrement)"]
    end

    subgraph Providers["Fournisseurs Externes"]
        Stripe["Stripe Checkout"]
        CinetPay["CinetPay (Absent de Laravel)"]
    end

    UI --> ProModal
    ProModal -. "onClick: onClose (AUCUN APPEL API)" .-> ProModal
    Store --> UI
    
    Routes --> SubCtrl
    Routes --> ArtCtrl
    Routes --> ResCtrl
    Routes --> ExpCtrl
    
    SubCtrl -. "checkout.session.completed" .-> ColUser
    SubCtrl x-.-x SubTable
    SubCtrl x-.-x PayTable
    
    ArtCtrl -->|"Retourne TOUT le contenu HTML"| UI
    ResCtrl -->|"Retourne TOUT le contenu"| UI
    ExpCtrl -->|"auth:sanctum mais ZERO check premium"| UI

    Stripe -. "Webhook" .-> SubCtrl
    CinetPay x-.-x Routes
```

---

## 3. Audit Approfondi du Système d'Abonnement

### 3.1. Structure des Données et Migrations
* **Migration `2026_07_07_230129_create_subscriptions_table.php`** :
  La table `subscriptions` existe dans le schéma PostgreSQL (`id`, `user_id`, `plan`, `status`, `start_date`, `end_date`, `created_at`, `updated_at`).
* **Modèle Eloquent `Subscription.php`** :
  Définit les casts `start_date` et `end_date` en `datetime`, ainsi que la relation `belongsTo(User::class)`.
* **Modèle `User.php`** :
  Contient la relation `hasMany(Subscription::class)`.

### 3.2. Réalité de la Base de Données (Requêtes Directes)
L'exécution de requêtes d'inspection sur la base PostgreSQL révèle la réalité suivante :
```bash
Subscriptions count: 0
Payments count: 0
Users subscriptionStatus distribution:
[{"subscriptionStatus":"active","count":1},{"subscriptionStatus":"free","count":9}]
```
* **La table `subscriptions` est totalement vide (0 ligne)**.
* **La table `payments` est totalement vide (0 ligne)**.
* **La SEULE et UNIQUE source de vérité** actuellement exploitée par le système est la colonne textuelle plate `users.subscriptionStatus`.

### 3.3. Analyse des Risques et Faiblesses Structurelles
1. **Accès Premium perpétuel et incontrôlé :**
   Lorsqu'un utilisateur passe à `subscriptionStatus = 'active'` ou `'premium'`, il n'existe **aucune date d'expiration (`end_date`)** ni date de renouvellement stockée. L'utilisateur reste Premium indéfiniment sans jamais repayer.
2. **Absence totale de synchronisation :**
   Le contrôleur `SubscriptionController.php` ne crée ni ne met à jour aucun enregistrement dans la table `subscriptions`.
3. **Absence de Scheduler/Cron d'expiration :**
   Aucune commande console (`php artisan schedule:run` ou `Command`) n'existe dans Laravel pour balayer les utilisateurs dont l'abonnement est échu et basculer leur statut vers `free`.
4. **Absence de gestion des statuts intermédiaires :**
   Les statuts essentiels au cycle de vie d'un SaaS B2B (`trialing`, `past_due`, `paused`, `cancelled_pending_period_end`, `expired`) sont inexistants. Le système ne gère qu'un commutateur binaire `'free'` vs `'premium'`/`'active'`.

---

## 4. Audit des Systèmes de Paiement (Stripe & CinetPay)

### 4.1. Passerelle Stripe
L'audit du fichier [`SubscriptionController.php`](file:///Users/romy/Projects_workspace/02_Freelance_Workspace/socialeg/socialeg_laravel/app/Http/Controllers/Api/SubscriptionController.php) met en évidence les constats suivants :

1. **Création de Session Checkout (`createCheckoutSession`) :**
   ```php
   'price' => env('STRIPE_PREMIUM_PRICE_ID', 'price_12345'),
   'mode' => 'subscription',
   ```
   * **Variables d'environnement manquantes :** `STRIPE_SECRET`, `STRIPE_PREMIUM_PRICE_ID` et `STRIPE_WEBHOOK_SECRET` sont **absentes du fichier `.env`**. Tout appel à cet endpoint échoue immédiatement avec une exception HTTP 500.
   * **Tarification unique et non configurable :** Le contrôleur ne gère qu'un seul prix hardcodé, ignorant les formules trimestrielles, annuelles et d'équipe présentées dans l'interface.
   * **Devise inadaptée :** Stripe Checkout est configuré sans spécification explicite de devise, alors que le marché ivoirien exige des montants en Francs CFA (XOF) ou en Euros (EUR).

2. **Réception et Traitement du Webhook (`webhook`) :**
   ```php
   if ($event->type == 'checkout.session.completed') {
       $session = $event->data->object;
       $userId = $session->client_reference_id;
       if ($userId) {
           $user = User::find($userId);
           if ($user) {
               $user->subscriptionStatus = 'premium';
               $user->save();
           }
       }
   }
   ```
   * **Absence d'Idempotence :** Aucune vérification n'est effectuée sur l'identifiant de l'événement (`$event->id`). En cas de renvoi automatique par Stripe (retry standard lors de latence réseau), l'événement est retraité sans garde-fou.
   * **Événements critiques ignorés :** Le webhook n'écoute ni `customer.subscription.deleted` (annulation), ni `customer.subscription.updated` (changement de formule), ni `invoice.payment_succeeded` (renouvellement périodique), ni `charge.refunded` (remboursement).
   * **Faiblesse du traitement de l'échec de paiement (`invoice.payment_failed`) :**
     ```php
     $customerEmail = $invoice->customer_email;
     $user = User::where('email', $customerEmail)->first();
     ```
     La recherche de l'utilisateur par l'email de facture Stripe (`customer_email`) est dangereuse : si un client utilise une adresse de facturation différente de son adresse de compte Socialeg, le downgrade échoue ou affecte le mauvais utilisateur. La seule référence fiable doit être l'ID utilisateur (`client_reference_id`) ou l'ID client Stripe (`stripe_customer_id`).

### 4.2. Passerelle CinetPay (Mobile Money CI : Orange, MTN, Moov, Wave)
L'audit complet des bases de code révèle une situation sans équivoque :

1. **Côté Backend Laravel :**
   * **0 occurrence de CinetPay** dans l'intégralité du projet `socialeg_laravel`.
   * **0 route API** dédiée à l'initiation (`/payments/initiate`), à la notification serveur (`/cinetpay/notify`), ou à la vérification (`/payments/verify`).
2. **Côté Mobile Flutter :**
   * L'application Flutter contient un composant `CinetPayCheckout` (`cinetpay: ^1.0.8`).
   * Cependant, le flux repose sur une vérification **exclusivement exécutée côté client** :
     ```dart
     waitResponse: (response) {
       if (response['status'] == 'ACCEPTED') success = true;
       Navigator.pop(context);
     }
     ```
   * **Faille majeure de sécurité :** Une fois le widget refermé avec `status == 'ACCEPTED'`, Flutter n'effectue aucune validation cryptographique serveur via l'API CinetPay (vérification du token HMAC / transaction status). Un utilisateur disposant d'un proxy HTTP ou d'une version modifiée du binaire Flutter peut débloquer l'accès Premium sans dépenser le moindre centime.
3. **Côté Web Socialeg :**
   * Aucune intégration de CinetPay n'est présente dans `socialeg_web`.

---

## 5. Audit de Sécurité : Protection des Contenus Juridiques Premium

Ce point constitue **la vulnérabilité la plus critique** découverte lors de cet audit.

### 5.1. Analyse Endpoint par Endpoint

| Ressource Juridique | Endpoint API | Statut Auth | Statut Premium | Données retournées sur le réseau | Faille constatée |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **Articles Juridiques** | `GET /api/legal-articles`<br>`GET /api/legal-articles/{id}` | **Public (0 auth)** | **Non vérifié** | **100% du contenu HTML intégral** (`$this->content`) |  **FUITE TOTALE DE PROPRIÉTÉ INTELLECTUELLE** |
| **Décryptages / Analyses** | `GET /api/analyses`<br>`GET /api/analyses/{id}` | **Public (0 auth)** | **Non vérifié** | **100% de l'analyse juridique intégrale** (`$this->content`) |  **Accessible sans compte** |
| **Ressources / Modèles RH** | `GET /api/resources`<br>`GET /api/resources/{id}` | **Public (0 auth)** | **Non vérifié** | **100% du texte et instructions du modèle** (`$this->content`) |  **Accessible sans compte** |
| **Textes Officiels** | `GET /api/legal-documents`<br>`GET /api/legal-documents/{id}` | **Public (0 auth)** | **Non vérifié** | Métadonnées et arborescence des textes | Normal (index public) |
| **Exports PDF Officiels** | `GET /api/legal-documents/{id}/export/pdf` | `auth:sanctum` | **Non vérifié (0 check)** | **Fichier PDF complet généré et téléchargé** |  **N'importe quel compte gratuit télécharge tous les PDF** |
| **Exports DOCX Officiels** | `GET /api/legal-documents/{id}/export/docx` | `auth:sanctum` | **Non vérifié (0 check)** | **Fichier Word complet généré et téléchargé** |  **N'importe quel compte gratuit télécharge tous les Word** |

### 5.2. Preuve Technique de la Faille (Code Source Laravel)

1. Dans [`LegalArticleResource.php`](file:///Users/romy/Projects_workspace/02_Freelance_Workspace/socialeg/socialeg_laravel/app/Http/Resources/LegalArticleResource.php#L19-L23) :
   ```php
   public function toArray(Request $request): array
   {
       return [
           'id' => $this->id,
           'title' => $this->title,
           'excerpt' => $this->excerpt,
           'content' => $this->content, // <- LIVRÉ EN CLAIR SANS AUCUNE CONDITION
           'isPremium' => (bool) $this->is_premium,
       ];
   }
   ```
2. Dans [`ExportController.php`](file:///Users/romy/Projects_workspace/02_Freelance_Workspace/socialeg/socialeg_laravel/app/Http/Controllers/Api/ExportController.php#L48-L55) :
   ```php
   public function exportPdf(Request $request, $id)
   {
       // auth:sanctum valide uniquement la présence d'un compte
       // MAIS aucune vérification de $request->user()->subscriptionStatus n'est effectuée !
       $data = $this->getDocumentTree($id);
       $pdf = Pdf::loadView('exports.legal_document_pdf', $data);
       return $pdf->download(...);
   }
   ```

### 5.3. Impact Cybersécurité et Business
* **Aspiration complète du patrimoine de Socialeg :** N'importe quel internaute ou concurrent peut exécuter un script d'une dizaine de lignes :
  ```bash
  curl "https://api.socialeg.ci/api/legal-articles?size=5000" > base_complete.json
  ```
  et aspirer en moins de 3 secondes l'intégralité du Code du Travail annoté, de la Convention Collective Interprofessionnelle (CCIB), des décrets d'application et des modèles contractuels sans débourser un centime et sans même avoir besoin de créer un compte.
* **Le Paywall frontend est purement cosmétique :** Le fait que le frontend masque certains éléments derrière un flou CSS ou une modale n'offre aucune protection réelle puisque les données brutes sont présentes dans les réponses HTTP JSON reçues par le navigateur.

---

## 6. Audit Approfondi du Système UI/UX de Socialeg Web

L'évaluation a été réalisée selon les standards d'excellence de **Mobbin** et de la plateforme de référence juridique ivoirienne.

### A. Structure Générale & Proportions de Mise en Page

```
Actuel (Problématique) :
┌──[40px]──[Logo]───────────────[Search 1680px]───────────────[Avatar]──[40px]──┐  (Full Bleed 100%)
│                                                                               │
│  ┌──[40px]──[Contenu Max-Width: 1680px]──────────────────────────────[40px]┐  │
│  │                                                                         │  │
└───────────────────────────────────────────────────────────────────────────────┘

Cible Recommandée (Standard Mobbin) :
┌───────────────────────────────────────────────────────────────────────────────┐
│     ┌──[Gutter 64px]──[Logo]──────[Search]──────[Avatar]──[Gutter 64px]──┐    │
│     │                     Max-Width: 1360px                              │    │
│     ├────────────────────────────────────────────────────────────────────┤    │
│     │                                                                    │    │
│     │                     Contenu Centré (1360px)                        │    │
│     └────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

1. **Marges latérales gauche/droite trop faibles :**
   * **Constat :** Dans `mobbin.css`, les conteneurs principaux (`.mb-navbar`, `.mb-hero-section`, `.mb-filterbar-container`, `.mb-showcase-section`, `.mb-customer-container`) utilisent une gouttière fixe de `padding: 0 40px`.
   * **Problème :** Sur des écrans de portable 13" ou 14" (1280px ou 1440px de large), 40px représentent seulement 2,7 % de marge latérale. Les cartes d'extrémités et les éléments du méga-index "collent" visuellement aux bords de la fenêtre, créant une sensation d'étouffement visuel indigne d'une interface haut de gamme.
   * **Recommandation :** 
     - Adopter une largeur maximale de contenu de **`1360px`** (ou `1400px` max) au lieu de `1680px`.
     - Appliquer des gouttières latérales progressives :
       * **Desktop large (>= 1440px) :** `padding: 0 64px`
       * **Desktop standard / Laptop (1024px - 1439px) :** `padding: 0 48px`
       * **Tablette (768px - 1023px) :** `padding: 0 32px`
       * **Mobile (< 768px) :** `padding: 0 20px`

2. **Désalignement vertical Navbar / Contenu :**
   * **Constat :** La classe `.mb-navbar` est en `width: 100%` sans conteneur de centrage intérieur. Sur un écran de 1920px, le logo est relégué à 40px du bord gauche et l'avatar à 40px du bord droit, alors que le contenu sous-jacent est restreint à 1680px et centré.
   * **Recommandation :** Englober les éléments de la navbar dans un conteneur intérieur centré partageant le même `max-width: 1360px` et les mêmes gouttières que le reste de la page.

---

### B. Nettoyage et Cohérence Visuelle

1. **Suppression des éléments graphiques parasites :**
   * Les faux indicateurs système mobiles (notch, icônes wifi, barres de réseau `Signal`, icônes batterie `BatteryFull`) dans la Section 2 sont anachroniques pour un portail web de travail destiné aux juristes et DRH.
   * Présence de boutons "✕" décoratifs non cliquables dans les en-têtes de cartes.
   * Éliminer les bordures superflues autour des badges inline.
2. **Hiérarchie typographique :**
   * Le contraste entre les titres de sections (`26px`/`32px` en graisse `800`) et les sous-titres (`14.5px`/`16px` en couleur `var(--mb-text-secondary)`) est bon, mais les libellés de catégories (`11px` tout en capitales) méritent une uniformisation typographique (`font-feature-settings: 'cv02', 'cv03', 'cv04'`).

---

### C. Repenser la Section 2 : Vitrine Interactive de Socialeg

#### Diagnostic de l'Existant (Section 2 Actuelle)
Actuellement, la Section 2 (`MobbinShowcaseGrid`) présente 4 cartes contenant des silhouettes de smartphones iOS noirs/gris :
1. Un simulateur STC miniature au format mobile.
2. Un fil d'actualités miniature au format mobile.
3. Un lecteur d'article de loi au format mobile.
4. Un téléchargement de modèle DOCX au format mobile.

**Incohérence majeure identifiée :**
Cette présentation donne l'impression que Socialeg est un catalogue d'applications iPhone téléchargeables sur l'App Store, au lieu de démontrer la puissance de l'outil de travail Socialeg Web sur ordinateur.
À l'inverse, la **Section 3** (« *Conçu pour les directions juridiques et RH en Côte d'Ivoire* ») présente un niveau de finition remarquable : cartes blanches épurées, bordures grises discrètes (`1px solid #E2E8F0`), coins adoucis (`border-radius: 20px`), badges contextuels élégants et typographie professionnelle.

#### Proposition de Refonte de la Section 2 : "Plateforme & Capacités Métier"

La nouvelle Section 2 doit adopter **la même grammaire visuelle que la Section 3**, mais en y intégrant de véritables **mini-interfaces interactives représentatives de l'application Web** :

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                 SECTION 2 CIBLE : CAPACITÉS DE LA PLATEFORME                │
├──────────────────────────────┬──────────────────────────────┬───────────────┤
│ 1. VEILLE & ACTUALITÉS       │ 2. LECTEUR DE TEXTES OFFICIELS│ 3. SIMULATEURS│
│    JURIDIQUES EN DIRECT      │    CONSOLIDÉS (CODE DU TRAVAIL│    RH & PAIE  │
│                              │                               │ (STC & CCIB)  │
│ [Badge: LÉGISLATION]         │ [Badge: DROIT DU TRAVAIL]     │ [Badge: PAIE] │
│ Mini-liste actualités réelles│ Sommaire dynamique, badge     │ Calculateur   │
│ avec dates et tags de source │ "Consolidé 2026", extrait     │ des tranches  │
│ officielle ivoirienne.       │ d'article avec typographie web│ CCIB en FCFA  │
├──────────────────────────────┼──────────────────────────────┼───────────────┤
│ 4. MODÈLES RH & CONTRATS     │ 5. EXPLORATEUR DE DOMAINES   │ 6. RECHERCHE  │
│    CONFORMES CI              │    & ARBORESCENCE JURIDIQUE   │    UNIVERSELLE│
│                              │                               │    (SPOTLIGHT)│
│ [Badge: OUTILS RH]           │ [Badge: NAVIGATION]           │ [Badge: ⌘K]   │
│ Aperçu fiche modèle Word/PDF │ Arborescence des 5 branches du│ Mini-dialogue │
│ téléchargeable avec mentions │ droit ivoirien avec compteurs │ de recherche  │
│ légales obligatoires.        │ réels d'articles disponibles. │ multi-critères│
└──────────────────────────────┴──────────────────────────────┴───────────────┘
```

Chaque carte de cette grille à 6 modules (3x2 sur grand écran, 2x3 sur tablette, 1x6 sur mobile) offrira :
* Le même conteneur blanc, le même rayon (`20px`) et la même ombre subtile que la Section 3.
* Une vraie prévisualisation interactive au survol (effet d'élévation `translateY(-2px)`, illumination discrète de la bordure).
* Un clic conduisant directement au module concerné dans l'espace de travail.

---

### D. Cohérence Globale de l'Enchaînement de la Landing Page

L'ordonnancement recommandé pour la page d'accueil devient fluide, logique et sans répétition :

1. **Header Mobbin sticky :** Logo + Barre de recherche Spotlight (⌘K) + Navigation principale + Avatar utilisateur réactif.
2. **Méga-Index Interactif 4 Colonnes :** Accès direct et exhaustif aux codes, textes, simulateurs et parcours.
3. **Barre de Filtres & Bandeau Flash Info :** Filtrage instantané par domaine + alerte sociale prioritaire (ex. SMIG à 75 000 FCFA).
4. **Section 2 — Vitrine des Capacités Métier (Refondue) :** Grille des 6 interfaces réelles de Socialeg Web.
5. **Section 3 — Retours d'Expérience & Cas d'Usage CI :** Témoignages illustrés des cabinets d'avocats, directions RH et relations sociales.
6. **Section 4 — Assistant Intelligent & Protocole MCP :** Présentation du serveur MCP et de l'assistant juridique IA.
7. **Section 5 — Appel à l'Action & Pied de Page :** Création de compte et liens institutionnels.

---

### E. Audit Ergonomique Multi-Résolutions

| Résolution Testée | Contexte / Appareil | Constats Visuels & Ergonomiques | Recommandation Précise |
| :--- | :--- | :--- | :--- |
| **1440 × 900** | Desktop Standard / MacBook Air 13" | Contenu trop large à 1680px, marges de 40px étriquées. | Restreindre le conteneur à 1360px avec gouttière de 64px. |
| **1280 × 800** | Laptop Compact / MacBook 12" | Les 4 colonnes du méga-index manquent de gouttière interne (`gap: 16px`). | Augmenter le gap à 24px et passer la vitrine en grille 2 ou 3 colonnes ajustée. |
| **768 × 1024** | Tablette iPad en mode Portrait | Le méga-index s'empile en 2x2 mais les cartes Section 3 manquent d'espace en 3 colonnes. | Grille 2 colonnes fluide pour les cas d'usage et les vitrines. |
| **390 × 844** | Smartphone iPhone 14/15/16 | La navbar compacte fonctionne bien, mais le défilement horizontal des filtres mériterait un indicateur de scroll (fade gradient). | Ajouter un dégradé de masque CSS (`mask-image: linear-gradient(...)`) à droite de la barre de filtres. |
| **320 × 640** | Smartphone Étroit (Android entrée de gamme) | Risque de tronquage sur le titre de la bannière flash info. | Autoriser le retour à la ligne sur 2 lignes maximum ou masquer le suffixe d'action. |

---

## 7. Audit Frontend du Paywall & Fonctionnalités Pro

L'examen du composant [`MobbinOverlays.jsx`](file:///Users/romy/Projects_workspace/02_Freelance_Workspace/socialeg/socialeg_web/src/components/mobbin/MobbinOverlays.jsx#L243-L306) et du store [`useAuthStore.js`](file:///Users/romy/Projects_workspace/02_Freelance_Workspace/socialeg/socialeg_web/src/store/useAuthStore.js) met au jour les divergences suivantes :

1. **Boutons d'Achat Inopérants :**
   Dans `MobbinProModal`, les boutons "Passer Pro" et "Créer une équipe" exécutent uniquement `onClick={onClose}`. Aucun appel réseau n'est déclenché.
2. **Déconnexion Monétaire :**
   La modale affiche des forfaits en Francs CFA :
   * **Pro :** 6 500 FCFA / mois (annuel) ou 9 500 FCFA / mois (trimestriel).
   * **Équipe :** 10 000 FCFA / membre / mois (annuel) ou 14 000 FCFA / membre / mois (trimestriel).
   Or, le backend Laravel est configuré avec un Price ID Stripe en devises étrangères sans conversion dynamique.
3. **Propriété `isPremium` dans le Store :**
   `useAuthStore` calcule `isPremium: ['premium', 'active', 'enterprise'].includes(user?.subscriptionStatus)`.
   Mais dans l'application, seuls deux composants mineurs vérifient ce drapeau (`ToolsSidebar.jsx` et `ToolsDashboardView.jsx`). Le reste de l'application (textes, analyses, simulateurs) ne vérifie jamais cette valeur.

---

## 8. Architecture Cible Recommandée

Pour corriger l'ensemble des failles et établir un système robuste et conforme aux normes bancaires et juridiques, voici l'architecture cible à implémenter :

```mermaid
sequenceDiagram
    autonumber
    actor Client as Utilisateur (Web / Mobile)
    participant API as Laravel 11 Gateway
    participant MW as Middleware: EnsureSubscribed
    participant DB as PostgreSQL (Subscriptions & Users)
    participant PSP as Stripe / CinetPay

    Note over Client, PSP: 1. Souscription & Activation Sécurisée
    Client->>API: POST /api/subscriptions/checkout { plan: "pro_yearly", provider: "cinetpay" }
    API->>DB: INSERT INTO payments (status: "pending", amount: 78000, provider: "cinetpay")
    API->>PSP: Initier Transaction (Serveur à Serveur avec Clé Secrète)
    PSP-->>API: URL de Paiement / Token de Paiement
    API-->>Client: { checkout_url: "https://..." }
    Client->>PSP: Règlement Sécurisé (Mobile Money / Carte)
    PSP->>API: Webhook Serveur / Callback Crypté (HMAC SHA-256)
    Note over API: Vérification Signature + Anti-Rejeu (Idempotence)
    API->>DB: UPDATE payments (status: "success")
    API->>DB: INSERT / UPDATE subscriptions (status: "active", start_date, end_date: +1 an)
    API->>DB: UPDATE users (subscriptionStatus: "premium")
    API-->>PSP: HTTP 200 OK

    Note over Client, DB: 2. Consultation de Contenu Juridique Protégé
    Client->>API: GET /api/legal-articles/42
    API->>MW: Contrôle d'Accès
    alt Utilisateur non connecté ou Free
        MW-->>Client: { id: 42, title: "Article 18.1", excerpt: "...", content: null, isPremium: true, lockReason: "SUBSCRIPTION_REQUIRED" }
    else Utilisateur Premium avec abonnement valide
        MW->>DB: Vérifier subscription.end_date > NOW()
        MW-->>Client: { id: 42, title: "Article 18.1", content: "<p>Texte intégral annoté...</p>", isPremium: true }
    end
```

### 8.1. Responsabilités Claires Backend (Laravel) vs Frontend (React)

* **Rôle Exclusif de Laravel (Source de Vérité Unique) :**
  1. La table `subscriptions` devient la source de vérité juridique et temporelle (`user_id`, `plan`, `status`, `start_date`, `end_date`, `stripe_id`, `cinetpay_id`).
  2. Un middleware dédié `CheckSubscription` vérifie en base que `subscriptions.status == 'active'` ET `end_date >= NOW()`.
  3. `LegalArticleResource`, `AnalysisResource` et `ResourceResource` **masquent le champ `content`** (retournent `null` ou un aperçu tronqué de 200 caractères) dès lors que la ressource est marquée `is_premium = true` et que le demandeur ne possède pas d'abonnement actif.
  4. `ExportController` vérifie impérativement les droits Premium avant de compiler et livrer les PDF et DOCX.
  5. Un cron quotidien `php artisan subscriptions:check-expirations` rétrograde automatiquement en `free` les comptes dont la date de fin est dépassée sans renouvellement.
  6. Une table `webhook_calls` enregistre les identifiants d'événements Stripe et CinetPay pour garantir une **idempotence absolue**.

* **Rôle Exclusif de React (Socialeg Web) :**
  1. Afficher l'état d'abonnement et gérer le déclenchement des paiements via les endpoints sécurisés de Laravel.
  2. Adapter l'interface en affichant un bloc d'incitation (Paywall Banner) lorsque le champ `content` d'un article est `null` avec `lockReason: "SUBSCRIPTION_REQUIRED"`.
  3. Ne stocker aucun contenu intégral Premium en cache non chiffré dans `localStorage`.

---

## 9. Liste des Problèmes Identifiés et Priorisation

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                 REGISTRE DES VULNÉRABILITÉS & AMÉLIORATIONS                 │
├────┬──────────────────────────────────────┬──────────┬──────────────────────┤
│ #  │ Problème Constaté                    │ Priorité │ Domaine              │
├────┼──────────────────────────────────────┼──────────┼──────────────────────┤
│ 1  │ Fuite totale des contenus Premium    │ CRITIQUE │ Cybersécurité API    │
│    │ via l'API publique sans restriction  │          │                      │
├────┼──────────────────────────────────────┼──────────┼──────────────────────┤
│ 2  │ Table `subscriptions` vide & statut  │ CRITIQUE │ Architecture Données │
│    │ perpétuel sans date d'expiration     │          │                      │
├────┼──────────────────────────────────────┼──────────┼──────────────────────┤
│ 3  │ CinetPay inexistant dans Laravel &   │ CRITIQUE │ Paiement & Business  │
│    │ validation client facilement falsifié│          │                      │
├────┼──────────────────────────────────────┼──────────┼──────────────────────┤
│ 4  │ Exports PDF/DOCX accessibles à tous  │ CRITIQUE │ Protection Actifs    │
│    │ les utilisateurs gratuits            │          │                      │
├────┼──────────────────────────────────────┼──────────┼──────────────────────┤
│ 5  │ Clés Stripe absentes du .env &       │ ÉLEVÉ    │ Fiabilité Paiement   │
│    │ webhook non idempotent               │          │                      │
├────┼──────────────────────────────────────┼──────────┼──────────────────────┤
│ 6  │ Section 2 (mockups iOS) discordante  │ ÉLEVÉ    │ Design & Produit     │
│    │ avec la qualité de la Section 3      │          │                      │
├────┼──────────────────────────────────────┼──────────┼──────────────────────┤
│ 7  │ Marges latérales Web trop faibles    │ MOYEN    │ Ergonomie UI         │
│    │ (40px) et conteneur trop large (1680)│          │                      │
├────┼──────────────────────────────────────┼──────────┼──────────────────────┤
│ 8  │ Modale Pro décorative (aucun flux)   │ MOYEN    │ Conversion Frontend  │
└────┴──────────────────────────────────────┴──────────┴──────────────────────┘
```

---

## 10. Plan d'Implémentation Recommandé (Roadmap)

L'implémentation future devra être cadencée selon les étapes séquentielles suivantes :

1. **Jalon 1 : Sécurisation Immédiate de l'API & Protection du Contenu (Priorité 1)**
   - Modifier `LegalArticleResource`, `AnalysisResource`, `ResourceResource` pour masquer le champ `content` si `is_premium` et utilisateur non éligible.
   - Sécuriser `ExportController` en vérifiant la validité de l'abonnement.
   - Créer le middleware `EnsureSubscribed`.
2. **Jalon 2 : Consolidation de la Table `subscriptions` & Service Métier (Priorité 2)**
   - Enrichir la table `subscriptions` (clés étrangères Stripe/CinetPay, cycle de facturation).
   - Créer `SubscriptionService` dans Laravel gérant activation, renouvellement, suspension et annulation.
   - Programmer la commande artisan de vérification des expirations.
3. **Jalon 3 : Passerelle de Paiement CinetPay & Harmonisation Stripe (Priorité 3)**
   - Implémenter le contrôleur `CinetPayController` avec vérification serveur à serveur et signature HMAC.
   - Compléter `SubscriptionController` pour Stripe avec table d'idempotence.
4. **Jalon 4 : Refonte UI/UX de la Section 2 & Optimisation des Espacements (Priorité 4)**
   - Remplacer les téléphones de la Section 2 par la grille des 6 cartes d'interface réelle au standard Section 3.
   - Ajuster la grille globale à `max-width: 1360px` avec gouttières de `64px` sur grand écran.
5. **Jalon 5 : Câblage Frontend du Tunnel d'Abonnement (Priorité 5)**
   - Connecter `MobbinProModal` aux endpoints de checkout Laravel.
   - Intégrer la page de retour de paiement (`/payment-success` et `/payment-cancel`).

---

## 11. Scénarios de Tests Nécessaires

Pour valider l'étanchéité de la future implémentation, la suite de tests devra couvrir :

1. **Test d'étanchéité API :** Une requête `curl` non authentifiée sur `/api/legal-articles/1` doit retourner `'content': null` et `'isPremium': true`.
2. **Test utilisateur gratuit :** Un utilisateur connecté avec `subscriptionStatus = 'free'` doit recevoir une erreur 403 Forbidden sur `/api/legal-documents/1/export/pdf`.
3. **Test souscription & expiration :** Création d'un abonnement avec `end_date = HIER`. L'exécution du scheduler doit rétrograder automatiquement le compte en `free`.
4. **Test webhook Stripe idempotent :** L'envoi répété 3 fois du même événement `checkout.session.completed` ne doit générer qu'une seule mise à jour en base de données.
5. **Test notification CinetPay sécurisée :** Un faux webhook avec signature HMAC invalide doit être rejeté avec un code HTTP 400/403.
6. **Test UI Responsive :** Vérification de l'absence de débordement horizontal et de la lisibilité des 6 vitrines sur iPhone (390px), iPad (768px) et Desktop (1440px).

---

## 12. Décisions Soumises à la Validation du Commanditaire

Avant tout lancement de développement, les arbitrages stratégiques suivants doivent être validés :

1. **Politique de monétisation et devise de référence :**
   * Confirmez-vous la grille tarifaire de **6 500 FCFA / mois** (individuel) et **10 000 FCFA / mois** (équipe) ?
   * Stripe doit-il opérer en Francs CFA (si supporté par votre compte) ou en Euros avec équivalence automatique ?
2. **Fournisseur prioritaire pour le marché ivoirien :**
   * Souhaitez-vous que **CinetPay (Mobile Money : Wave, Orange Money, MTN, Moov)** soit proposé en premier choix par défaut sur le Web, avec Stripe (carte bancaire internationale) en option secondaire ?
3. **Périmètre de gratuité du contenu juridique :**
   * Quels articles ou textes doivent rester accessibles gratuitement (freemium) ?
   * Recommandation : Les 10 premiers articles de chaque code et les actualités flash restent 100 % publics (pour le référencement SEO et la découvrabilité), tandis que les textes d'application, décrets, annotations de jurisprudence, modèles de contrats et exports PDF/Word sont strictement verrouillés sous abonnement Premium.
4. **Validation de la refonte visuelle de la Section 2 :**
   * Validez-vous le remplacement des 4 silhouettes de smartphones par les 6 cartes vitrines d'interfaces Web reprenant le design épuré de la Section 3 ?

