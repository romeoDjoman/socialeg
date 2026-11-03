# SOCIALeg WEB — PHASE 2A : AUDIT PRÉALABLE
## Authentification, Profil et Synchronisation de Session

**Date :** 3 Novembre 2026  
**Document :** `SOCIALEG_WEB_AUDIT/17_PHASE_2A_AUTHENTICATION_AUDIT.md`  
**Statut :** Audit technique exhaustif — Aucune modification de code effectuée  
**Périmètre :** Backend Laravel 11 (`socialeg_laravel`), Mobile Flutter (`socialeg_mobile`), Web React/Vite (`socialeg_web`)

---

## 1. Résumé Exécutif & Constats Majeurs

L'audit approfondi de l'écosystème Socialeg met en lumière une transition historique non finalisée entre un ancien backend Strapi et le nouveau backend Laravel 11 (Filament & Sanctum).

### 🚨 Les 5 découvertes critiques de l'audit :
1. **Méthode `logout` manquante dans Laravel :** La route `POST /api/logout` pointe vers `Api\AuthController@logout`, mais **la méthode `logout()` n'existe pas** dans le contrôleur `AuthController.php`. Tout appel réseau à la déconnexion lève une exception 500 (`BadMethodCallException`).
2. **Champ `phone` obligatoire à l'inscription :** Le validateur Laravel de `POST /api/auth/local/register` exige `'phone' => 'required|phone:AUTO'`. Or, le formulaire d'inscription actuel de `socialeg_web` (`LoginPage.jsx`) ne comporte aucun champ téléphone, provoquant systématiquement une erreur 422.
3. **Format des tokens (Clé `jwt`) :** Pour assurer une rétrocompatibilité avec Strapi, Laravel Sanctum retourne le Personal Access Token sous la clé `'jwt'` (`{"jwt": "1|...", "user": {...}}`). Le client web actuel attendait `'token'`.
4. **Mode Sanctum configuré en Bearer Token pur :** Le middleware `statefulApi()` n'est pas activé dans `bootstrap/app.php`. Laravel fonctionne donc en **Personal Access Tokens (Bearer)** via la table `personal_access_tokens` (expiration à 30 jours), et non en session cookies SPA.
5. **Absence de route dédiée au statut Premium :** Le frontend web appelait des endpoints fictifs (`/auth/premium-status`, `/favorites/toggle`). La source de vérité unique côté backend est le champ `subscriptionStatus` retourné par `GET /api/users/me`.

---

## 2. Audit du Backend Laravel (`socialeg_laravel`)

### 2.1. Architecture & Fonctionnement de Laravel Sanctum
- **Version Framework :** Laravel 11.x, PHP 8.2+, PostgreSQL / SQLite.
- **Package d'authentification :** `laravel/sanctum` v4.x avec le trait `HasApiTokens` sur le modèle `App\Models\User`.
- **Mode d'authentification effectif :** **Bearer Token (Personal Access Tokens)**.
  - La configuration dans `config/sanctum.php` définit `'guard' => ['web']` et `'expiration' => 60 * 24 * 30` (43 200 minutes = 30 jours).
  - Dans `bootstrap/app.php`, aucun middleware stateful n'est enregistré dans le groupe API.
  - Chaque appel d'authentification génère un token via `$user->createToken('auth_token')->plainTextToken`.
  - Le hash SHA-256 du token est stocké dans la table `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`).
  - L'expiration est calculée à partir de `created_at` + 30 jours.
- **Middlewares appliqués :**
  - Routes publiques : groupe `api` standard (`SubstituteBindings`).
  - Routes protégées : `auth:sanctum` (valide l'en-tête `Authorization: Bearer <plainTextToken>`).
- **Modèle Utilisateur (`App\Models\User`) :**
  - Attributs mass-assignable : `name`, `email`, `phone`, `password`, `subscriptionStatus`, `first_name`, `last_name`, `profile_type`, `avatar`.
  - `email_verified_at` est casté en `datetime`, mais l'interface `MustVerifyEmail` est actuellement désactivée (`// use Illuminate\Contracts\Auth\MustVerifyEmail;`).

---

### 2.2. Cartographie Exhaustive des Endpoints d'Authentification

#### 1. Inscription Locale
- **Méthode :** `POST`
- **URL :** `/api/auth/local/register`
- **Contrôleur :** `App\Http\Controllers\Api\AuthController@register`
- **Accès :** Public
- **Paramètres requis :**
  - `email` (string, email valide, unique:users)
  - `password` (string, min: 6 caractères)
  - `phone` (string, format téléphonique international valide : `phone:AUTO`)
  - `firstName` (string, optionnel)
  - `lastName` (string, optionnel)
  - `profileType` (string, optionnel : ex. `avocat`, `rh`, `salarie`, `magistrat`, `etudiant`)
- **Exemple de Requête :**
  ```json
  POST /api/auth/local/register HTTP/1.1
  Content-Type: application/json
  Accept: application/json

  {
    "email": "koffi.kan@entreprise.ci",
    "password": "MotDePasseSecurise2026!",
    "phone": "+2250701020304",
    "firstName": "Koffi",
    "lastName": "Kan",
    "profileType": "rh"
  }
  ```
- **Exemple de Réponse Succès (HTTP 200) :**
  ```json
  {
    "jwt": "1|yUfG81...plainTextToken...",
    "user": {
      "id": 14,
      "username": "koffi.kan@entreprise.ci",
      "email": "koffi.kan@entreprise.ci",
      "firstName": "Koffi",
      "lastName": "Kan",
      "profileType": "rh",
      "subscriptionStatus": "free",
      "avatar": null,
      "createdAt": "2026-11-03T01:00:00.000000Z",
      "updatedAt": "2026-11-03T01:00:00.000000Z"
    }
  }
  ```
- **Erreurs possibles :**
  - `422 Unprocessable Entity` : Email déjà pris, mot de passe trop court (<6), ou téléphone manquant/invalide.

---

#### 2. Connexion Locale
- **Méthode :** `POST`
- **URL :** `/api/auth/local`
- **Contrôleur :** `App\Http\Controllers\Api\AuthController@login`
- **Accès :** Public
- **Paramètres requis :**
  - `identifier` (string, email obligatoire)
  - `password` (string, obligatoire)
- **Exemple de Requête :**
  ```json
  POST /api/auth/local HTTP/1.1
  Content-Type: application/json
  Accept: application/json

  {
    "identifier": "koffi.kan@entreprise.ci",
    "password": "MotDePasseSecurise2026!"
  }
  ```
- **Exemple de Réponse Succès (HTTP 200) :**
  ```json
  {
    "jwt": "2|hJkL99...plainTextToken...",
    "user": {
      "id": 14,
      "username": "koffi.kan@entreprise.ci",
      "email": "koffi.kan@entreprise.ci",
      "firstName": "Koffi",
      "lastName": "Kan",
      "profileType": "rh",
      "subscriptionStatus": "free",
      "avatar": null,
      "createdAt": "2026-11-03T01:00:00.000000Z",
      "updatedAt": "2026-11-03T01:00:00.000000Z"
    }
  }
  ```
- **Erreurs possibles :**
  - `400 Bad Request` :
    ```json
    {
      "error": {
        "message": "Invalid credentials"
      }
    }
    ```
  - `422 Unprocessable Entity` : Champs `identifier` ou `password` manquants.

---

#### 3. Déconnexion
- **Méthode :** `POST`
- **URL :** `/api/logout`
- **Contrôleur :** `App\Http\Controllers\Api\AuthController@logout`
- **Accès :** Protégé (`auth:sanctum`)
- **État actuel :** ⚠️ **ANOMALIE CRITIQUE — MÉTHODE MANQUANTE**
  - La route est déclarée dans `routes/api.php` mais `AuthController::logout` n'a pas été codée dans le contrôleur.
  - Résultat actuel : `500 Server Error` (`BadMethodCallException`).
- **Comportement attendu à implémenter :**
  ```php
  public function logout(Request $request)
  {
      $request->user()->currentAccessToken()->delete();
      return response()->json([
          'success' => true,
          'message' => 'Déconnexion réussie'
      ]);
  }
  ```

---

#### 4. Consultation du Profil Courant
- **Méthode :** `GET`
- **URL :** `/api/users/me` (ou `/api/user`)
- **Contrôleur :** `App\Http\Controllers\Api\AuthController@me`
- **Accès :** Protégé (`auth:sanctum`)
- **En-tête requis :** `Authorization: Bearer <jwt_token>`
- **Exemple de Réponse Succès (HTTP 200) :**
  ```json
  {
    "id": 14,
    "username": "koffi.kan@entreprise.ci",
    "email": "koffi.kan@entreprise.ci",
    "firstName": "Koffi",
    "lastName": "Kan",
    "profileType": "rh",
    "subscriptionStatus": "premium",
    "avatar": {
      "url": "https://socialeg-backend-laravel.onrender.com/storage/avatars/avatar14.jpg"
    },
    "createdAt": "2026-11-03T01:00:00.000000Z",
    "updatedAt": "2026-11-03T01:05:00.000000Z"
  }
  ```
- **Erreurs possibles :**
  - `401 Unauthorized` : Token absent, invalide ou expiré (`{"message": "Unauthenticated."}`).

---

#### 5. Mise à jour du Profil
- **Méthode :** `PUT` ou `POST`
- **URL :** `/api/users/me`
- **Contrôleur :** `App\Http\Controllers\Api\AuthController@me`
- **Accès :** Protégé (`auth:sanctum`)
- **Champs modifiables :** `firstName`, `lastName`, `profileType`, `email`.
- **Exemple de Requête :**
  ```json
  PUT /api/users/me HTTP/1.1
  Authorization: Bearer 2|hJkL99...
  Content-Type: application/json

  {
    "firstName": "Koffi Martial",
    "lastName": "Kan",
    "profileType": "avocat"
  }
  ```
- **Exemple de Réponse (HTTP 200) :** Objet utilisateur mis à jour selon `formatUser()`.
- **Erreurs possibles :**
  - `422 Unprocessable Entity` : Si modification d'email vers une adresse déjà utilisée.

---

#### 6. Téléversement d'Avatar
- **Méthode :** `POST`
- **URL :** `/api/upload`
- **Contrôleur :** `App\Http\Controllers\Api\AuthController@uploadAvatar`
- **Accès :** Protégé (`auth:sanctum`)
- **Format :** `multipart/form-data`
- **Champ requis :** `files` (fichier image, max: 2048 Ko).
- **Réponse Succès (HTTP 200) :**
  ```json
  {
    "success": true,
    "message": "Avatar updated successfully",
    "user": { ... }
  }
  ```

---

#### 7. Changement de Mot de Passe
- **Méthode :** `POST`
- **URL :** `/api/auth/change-password`
- **Contrôleur :** `App\Http\Controllers\Api\AuthController@changePassword`
- **Accès :** Protégé (`auth:sanctum`)
- **Paramètres :** `currentPassword`, `password` (min: 6).
- **Réponse Succès (HTTP 200) :** `{"message": "Mot de passe modifié avec succès"}`
- **Erreurs possibles :** `400 Bad Request` si le mot de passe actuel est erroné.

---

#### 8. Mot de Passe Oublié & Réinitialisation
- **Demande de lien :** `POST /api/auth/forgot-password` (champ: `email`). Envoie un token de réinitialisation via le broker Laravel (actuellement consigné dans les logs).
- **Réinitialisation effective :** `POST /api/auth/reset-password`
  - Paramètres requis : `email`, `token`, `password` (min: 8), `password_confirmation`.
  - Réponse : `200 OK` (`Mot de passe réinitialisé avec succès`) ou `400 Bad Request` (`Jeton invalide ou expiré`).

---

#### 9. Suppression de Compte (Conformité RGPD)
- **Méthode :** `DELETE`
- **URL :** `/api/users/me`
- **Contrôleur :** `App\Http\Controllers\Api\AuthController@deleteAccount`
- **Accès :** Protégé (`auth:sanctum`)
- **Action :** Révocation de tous les tokens personnels (`$user->tokens()->delete()`) et suppression définitive de la ligne en base de données (`$user->delete()`).
- **Réponse Succès (HTTP 200) :** `{"success": true, "message": "Account permanently deleted"}`

---

#### 10. Confirmation d'Email
- **Méthode :** `POST`
- **URL :** `/api/auth/send-email-confirmation`
- **Contrôleur :** `App\Http\Controllers\Api\AuthController@sendEmailConfirmation`
- **État actuel :** ⚠️ **STUB PLACEHOLDER**
  - Retourne statiquement `{"message": "Email de confirmation envoyé."}` sans envoyer de courriel réel.

---

## 3. Audit de l'Application Mobile (`socialeg_mobile`)

### 3.1. Architecture & Providers
- **Provider central :** `AuthStateProvider` (`socialeg_mobile/lib/contexts/auth_provider.dart`), étendant `ChangeNotifier`.
- **Client HTTP :** `ApiClient` (`socialeg_mobile/lib/core/services/api_client.dart`), encapsulant `http.Client`.

### 3.2. Stockage des Données & Tokens
- **Niveau Chiffré :** `FlutterSecureStorage` (Keychain iOS / EncryptedSharedPreferences Android).
  - Clés utilisées :
    - `'jwt_token'` : Stocke le Bearer Token Laravel.
    - `'current_user_secure'` : Stocke le JSON brut de l'utilisateur.
- **Niveau Cache / Préférences :** `SharedPreferences`.
  - Clés : `'current_user'`, `'has_seen_onboarding'`.

### 3.3. Cycle de Vie de la Session
1. **Démarrage (`checkAuth`) :**
   - Lecture concurrente de `'jwt_token'` et `'current_user_secure'`.
   - Hydratation synchrone immédiate de `_currentUser` pour afficher l'interface sans écran blanc.
   - Appel asynchrone non-bloquant `_refreshProfile()` vers `GET /api/users/me?populate=*`.
   - Si `200 OK` : mise à jour silencieuse des données en cache.
   - Si `401 Unauthorized` : purge locale immédiate de la session (`logout()`).
2. **Déconnexion (`logout`) :**
   - Purement locale : suppression des clés dans `FlutterSecureStorage` et `SharedPreferences`.
   - **Aucun appel réseau vers `/api/logout`** (ce qui explique pourquoi l'absence de méthode dans Laravel n'a pas été détectée par le mobile).
3. **Mécanisme de secours hors-ligne (Démo Offline) :**
   - En cas d'échec réseau ou de timeout (typiquement le « cold start » du conteneur Render gratuit pouvant prendre 45 secondes), si les identifiants saisis correspondent au compte de test certifié (`demo@socialeg.ci` / `DemoSocialeg2026!`), le mobile génère une session de démonstration locale pour ne pas bloquer l'évaluateur.
4. **Gestion du statut d'abonnement :**
   - Dans `auth_provider.dart` ligne 28 : `bool get isSubscribed => true;` (bypass hardcodé pour les tests mobiles).
   - Dans la méthode `refreshSubscriptionStatus()`, l'attribut `subscriptionStatus` est lu depuis la réponse backend.

---

## 4. Audit de Socialeg Web (`socialeg_web`)

### 4.1. Architecture Actuelle
- **Stack :** React 18, Vite 5, React Router v6, Zustand avec middleware `persist`.
- **Organisation des dossiers :**
  - `src/components/mobbin/` : Shell applicatif Mobbin (Navbar, Explore, Overlays, CustomerStories).
  - `src/components/pages/` : Pages de premier niveau (`LandingPage.jsx`, `LoginPage.jsx`).
  - `src/components/settings/` : Vues de configuration (`ProfileSettings.jsx`).
  - `src/store/` : Stores Zustand (`useAuthStore.js`, `useDocumentStore.js`, `useUIStore.js`, etc.).
  - `src/services/` : Communication réseau (`api.js`).

### 4.2. État du Store d'Authentification (`useAuthStore.js`)
- Le store utilise `zustand/middleware/persist` avec la clé localStorage `'auth-storage'`.
- **Incohérences décelées :**
  ```javascript
  // Actuellement dans useAuthStore.js :
  token: data.token,           // ❌ Laravel retourne data.jwt
  isPremium: data.user.isPremium // ❌ Laravel retourne data.user.subscriptionStatus
  ```
- **Endpoints appelés dans `src/services/api.js` :**
  ```javascript
  // Actuellement dans api.js :
  POST /auth/login             // ❌ Laravel exige POST /auth/local (avec identifier)
  GET  /auth/premium-status    // ❌ Endpoint inexistant dans Laravel
  POST /favorites/toggle       // ❌ Endpoint inexistant dans Laravel
  GET  /tools                  // ❌ Endpoint inexistant (la route est /resources)
  ```

### 4.3. Analyse de l'Écran de Connexion (`LoginPage.jsx`)
- **Points forts :**
  - Design remarquable, 100% conforme au design system Mobbin (bordures fines, typographie nette, pills de démonstration rapide, bascule de thème clair/sombre/système).
  - Bouton invité permettant d'accéder au Workspace sans bloquer la visite.
- **Points bloquants identifiés :**
  1. **Formulaire d'inscription incomplet :** Le formulaire n'affiche que `email` et `password`. Or, le validateur Laravel exige `phone` et accepte `firstName`, `lastName`, `profileType`.
  2. **Pas de récupération de mot de passe :** Le lien « Mot de passe oublié ? » n'ouvre pas de vue ni de modale.
  3. **Pas de routage protégé :** L'application ne redirige pas les utilisateurs non authentifiés lorsqu'ils tentent d'accéder à des vues privées.

---

## 5. Matrice Comparative des Écarts & Alignements

| Fonctionnalité | Backend Laravel (`socialeg_laravel`) | Mobile (`socialeg_mobile`) | Web Actuel (`socialeg_web`) | Statut & Action requise |
| :--- | :--- | :--- | :--- | :--- |
| **Route Connexion** | `POST /api/auth/local` | Utilise `/auth/local` | Appelle `/auth/login` | 🔴 **À corriger côté web** : router vers `/auth/local` avec champ `identifier`. |
| **Clé du Token** | Retourne `{"jwt": "..."}` | Lit `data['jwt']` | Attend `data.token` | 🔴 **À corriger côté web** : lire `data.jwt`. |
| **Route Inscription** | `POST /api/auth/local/register` | Utilise `/auth/local/register` | Appelle `/auth/local` | 🔴 **À corriger côté web** : brancher sur `/auth/local/register`. |
| **Champ Téléphone** | Requis (`phone:AUTO`) | Optionnel / extraData | Absent du formulaire | 🟡 **À corriger** : Ajouter le champ `phone` dans `LoginPage.jsx` ou rendre nullable dans Laravel. |
| **Route Déconnexion** | `POST /api/logout` (non codée) | Déconnexion locale | Déconnexion locale | 🔴 **À corriger côté backend** : implémenter `AuthController::logout`. |
| **Profil Utilisateur** | `GET /api/users/me` | Appelle `/users/me` | Non branché | 🟢 **Alignement parfait** sur `/api/users/me`. |
| **Statut Premium** | `user.subscriptionStatus` | `subscriptionStatus` | Attend `user.isPremium` | 🟡 **À harmoniser** : déduire `isPremium = status === 'premium' \|\| status === 'active'`. |
| **Stockage Token** | Hashé en base de données | Keychain / KeyStore | LocalStorage | 🟢 Compatible Bearer token. |

---

## 6. Architecture Cible Recommandée pour Socialeg Web

```mermaid
flowchart TD
    subgraph UI ["Couche Présentation (React)"]
        LP["LoginPage.jsx"]
        MN["MobbinNavbar.jsx (Avatar & Menu)"]
        PR["ProtectedRoute.jsx (Guard)"]
        PS["ProfileSettings.jsx"]
    end

    subgraph State ["Couche État Global (Zustand)"]
        UAS["useAuthStore.js"]
        UAS --> |user, token, isPremium| UI
    end

    subgraph Services ["Couche Services Applicatifs"]
        AS["authService.js"]
        US["userService.js"]
        UAS --> AS
        UAS --> US
    end

    subgraph Network ["Couche Transport & Sécurité"]
        FC["apiClient.js (Fetch Wrapper)"]
        AS --> FC
        US --> FC
        FC --> |"Authorization: Bearer <jwt>"| API["Backend Laravel (Sanctum)"]
        FC --> |Interception 401| UAS
    end
```

### 6.1. Responsabilités des Couches

1. **`apiClient.js` (Client HTTP Centralisé) :**
   - Injection systématique de l'en-tête `Authorization: Bearer ${token}`.
   - En-têtes standard : `Content-Type: application/json`, `Accept: application/json`.
   - Intercepteur de réponse universel :
     - Si `401 Unauthorized` sur une route protégée : appel automatique de `useAuthStore.getState().logout()` et redirection vers `/login?expired=true`.
     - Si `403 Forbidden` : notification d'accès refusé (ou modale d'upgrade Premium).
     - Si `500` / Timeout réseau : message convivial d'erreur serveur (notamment si le backend Render se réveille).
2. **`authService.js` (Logique Métier Authentification) :**
   - `login(identifier, password)` : appel à `POST /api/auth/local`.
   - `register({ email, password, phone, firstName, lastName, profileType })` : appel à `POST /api/auth/local/register`.
   - `logout()` : appel réseau à `POST /api/logout` + purge locale.
   - `forgotPassword(email)` : appel à `POST /api/auth/forgot-password`.
   - `resetPassword({ email, token, password, passwordConfirmation })` : appel à `POST /api/auth/reset-password`.
3. **`userService.js` (Gestion de Compte & Profil) :**
   - `getMe()` : appel à `GET /api/users/me`.
   - `updateProfile(data)` : appel à `PUT /api/users/me`.
   - `uploadAvatar(file)` : envoi multipart vers `POST /api/upload`.
   - `changePassword(currentPassword, newPassword)` : appel à `POST /api/auth/change-password`.
   - `deleteAccount()` : appel à `DELETE /api/users/me`.
4. **`useAuthStore.js` (État Réactif & Restauration) :**
   - Conservation du state : `user`, `token`, `isAuthenticated`, `isLoading`, `error`.
   - `isPremium` calculé dynamiquement :
     ```javascript
     isPremium: ['premium', 'active', 'enterprise'].includes(user?.subscriptionStatus)
     ```
   - Méthode `initializeAuth()` : au chargement de l'application, si un token existe, appel non bloquant à `userService.getMe()` pour rafraîchir les droits et le statut d'abonnement.
5. **`<ProtectedRoute />` (Garde de Navigation) :**
   - Vérifie `isAuthenticated`.
   - Si non authentifié : redirige vers `/login` avec conservation de l'URL cible (`state: { from: location }`).
   - Si un rôle ou abonnement spécifique est requis (`requirePremium={true}`) et que l'utilisateur est free : ouvre la modale Pro (`MobbinProModal`) au lieu de bloquer brutalement l'écran.

---

## 7. Analyse de Sécurité

### 7.1. Configuration CORS
- **Situation actuelle :** Le fichier `config/cors.php` n'est pas publié dans `socialeg_laravel/config/`. Laravel utilise la configuration par défaut de `vendor/.../cors.php` avec `'allowed_origins' => ['*']` et `'supports_credentials' => false`.
- **Implication de sécurité :**
  - En mode Bearer token, `'*'` fonctionne sans erreur de navigateur car aucun cookie n'est transporté.
  - Cependant, autoriser n'importe quelle origine (`*`) expose les endpoints publics à des appels tiers non souhaités.
  - **Recommandation :** Publier `config/cors.php` et restreindre les origines autorisées aux domaines stricts :
    ```php
    'allowed_origins' => [
        'http://localhost:5173',
        'http://localhost:3000',
        'http://127.0.0.1:5173',
        'https://socialeg.ci',
        'https://www.socialeg.ci',
        'https://socialeg-web.web.app'
    ],
    ```

### 7.2. Stockage du Token côté Navigateur
- Dans une SPA classique utilisant des Personal Access Tokens, le token est généralement stocké dans `localStorage` ou `sessionStorage`.
- **Risque associé :** Exposition potentielle aux attaques Cross-Site Scripting (XSS).
- **Mesures de remédiation indispensables :**
  1. Sanitisation stricte de tout rendu Markdown ou HTML (textes de lois, actualités, décryptages) via `DOMPurify` avant affichage.
  2. Expiration programmée du token Sanctum côté serveur (actuellement 30 jours, ajustable à 7 jours ou 24h avec mécanisme de rafraîchissement).
  3. Option future pour un niveau bancaire/juridique strict : configuration de Sanctum en mode **Stateful SPA** avec cookies `HttpOnly` chiffrés (`SameSite=Lax`). Dans ce cas, les tokens ne sont jamais accessibles en JavaScript.

### 7.3. Séparation Étanchéité Authentification vs Autorisation Premium
- **Règle absolue :** Un utilisateur est juridiquement et techniquement Premium **uniquement si le serveur valide la requête**.
- **Conséquence :** Le booléen `isPremium` dans le frontend sert **exclusivement à adapter l'expérience utilisateur** (afficher/masquer les badges, orienter la navigation, ouvrir la modale Pro).
- Les endpoints sensibles du backend (téléchargement de modèles RH confidentiels, exports PDF complets, accès aux décrets récents) doivent impérativement vérifier l'abonnement côté serveur via un middleware dédié (ex: `CheckSubscriptionMiddleware`).

---

## 8. Endpoints Manquants ou à Corriger dans le Backend Laravel

Avant le déploiement en production, les ajustements suivants devront être apportés au backend :

| # | Endpoint | Nature du problème | Correction requise |
| :-: | :--- | :--- | :--- |
| **1** | `POST /api/logout` | Méthode absente dans `AuthController.php` | Ajouter la méthode `logout(Request $request)` révoquant le token courant (`$request->user()->currentAccessToken()->delete()`). |
| **2** | `POST /api/auth/local/register` | `phone` obligatoire (`required\|phone:AUTO`) | Conserver l'obligation du téléphone mais ajouter le champ correspondant dans le formulaire web. |
| **3** | `POST /api/auth/local/register` | `phone` non retourné dans `formatUser()` | Ajouter `'phone' => $user->phone` dans la méthode `formatUser()` pour que le profil web connaisse le numéro. |
| **4** | `POST /api/auth/send-email-confirmation` | Méthode fictive (stub) | Implémenter la notification `VerifyEmail` avec Laravel Mail lorsque le SMTP sera provisionné. |
| **5** | CORS | `config/cors.php` absent | Exécuter `php artisan config:publish cors` et renseigner les domaines frontend explicites. |

---

## 9. Plan d'Implémentation Détaillé (Phase 2B)

Dès réception du GO formel, l'implémentation sera menée selon le plan rigoureux suivant :

```
Phase 2B.1 : Préparation & Durcissement Backend
 ├── 1. Ajout de la méthode logout() dans AuthController.php
 ├── 2. Exposition du champ 'phone' dans formatUser()
 └── 3. Publication et configuration stricte de config/cors.php

Phase 2B.2 : Fondations Client API Web (socialeg_web)
 ├── 1. Création de src/services/apiClient.js (intercepteurs, token Bearer, gestion 401)
 ├── 2. Création de src/services/authService.js (login, register, logout, recovery)
 └── 3. Création de src/services/userService.js (profil, avatar, mot de passe)

Phase 2B.3 : Refactorisation du Store d'Authentification
 ├── 1. Mise à jour de useAuthStore.js (mapping token = jwt, subscriptionStatus)
 ├── 2. Implémentation du bootstrap de session au chargement (useAuthInit)
 └── 3. Mécanisme de déconnexion et purge propre

Phase 2B.4 : Écrans & Composants d'Authentification
 ├── 1. Mise à niveau de LoginPage.jsx (connexion, formulaire d'inscription complet avec téléphone)
 ├── 2. Intégration de la modale / vue « Mot de passe oublié »
 └── 3. Création du composant <ProtectedRoute /> pour React Router

Phase 2B.5 : Connexion du Shell Applicatif (Navbar & Profil)
 ├── 1. Liaison de MobbinNavbar.jsx au store réel (nom, email, initiales, statut Pro)
 ├── 2. Déconnexion fonctionnelle depuis le menu utilisateur
 └── 3. Affichage des vraies données utilisateur dans ProfileSettings.jsx

Phase 2B.6 : Tests de Validation & Recette Sécurité
 ├── 1. Test unitaire et e2e du cycle inscription -> connexion -> profil -> déconnexion
 ├── 2. Test de l'expiration de session (interception 401)
 └── 3. Test du mode Invité et des redirections de sécurité
```

---

## 10. Critères de Validation & Recette Technique

| Critère | Description | Méthode de vérification |
| :--- | :--- | :--- |
| **Inscription Web Réelle** | Un nouvel utilisateur peut créer un compte avec email, mot de passe et numéro ivoirien. | Vérification de la création de la ligne dans la table `users` de PostgreSQL. |
| **Connexion & Token** | La saisie d'identifiants valides délivre un token personnel et le stocke de manière sécurisée. | Token présent dans le store et vérifiable dans `personal_access_tokens`. |
| **Persistance de Session** | Un rechargement complet de la page (`F5`) conserve l'utilisateur connecté sans clignotement. | Le store restaure l'état et rafraîchit les données depuis `GET /api/users/me`. |
| **Déconnexion Réseau** | Cliquer sur « Déconnexion » purge le store et révoque le token dans la base backend. | Le token est supprimé de `personal_access_tokens` et l'utilisateur est redirigé vers `/login`. |
| **Expiration de Token** | Si le token est révoqué côté serveur, le premier appel API redirige vers la connexion. | Simulation par révocation manuelle et vérification de la capture 401. |
| **Sécurité XSS & CORS** | Aucun script malveillant ne peut être injecté ; les requêtes proviennent des origines déclarées. | Audit automatisé et tests d'en-têtes HTTP. |

