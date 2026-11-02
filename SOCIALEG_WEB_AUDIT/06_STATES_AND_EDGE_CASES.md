# 06 — Audit des États d'Interface et des Cas Limites (Edge Cases)

Ce document répertorie l'ensemble des états système, états d'interface (UI) et cas limites identifiés dans **Socialeg Mobile**, ainsi que les exigences de robustesse et de résilience imposées pour la conception de **Socialeg Web**.

---

## 1. Inventaire des États d'Interface (UI States)

Pour chaque écran et composant majeur, Socialeg implémente ou doit implémenter 10 états fondamentaux :

### A. État Initial (Initial / Idle)
* **Description** : L'état par défaut avant toute interaction utilisateur ou déclenchement de requête asynchrone.
* **Comportement Mobile** : Formulaires vierges avec placeholders grisés, simulateurs initialisés aux valeurs par défaut de base (CDI, salaire 0 FCFA, 1 an d'ancienneté, secteur Commerce), barre de recherche globale affichant des suggestions de mots-clés récents.
* **Transposition Web** : Autofocus intelligent sur le champ de recherche ou premier input, affichage de raccourcis clavier (`⌘K` / `Ctrl+K`), valeurs par défaut explicites avec infobulles explicatives.

### B. État de Chargement (Loading & Shimmer Skeletons)
* **Description** : En attente de réponse du serveur ou d'exécution d'une requête locale lourde.
* **Comportement Mobile** :
  - `SocialegLoading` : Spinner circulaire animé avec effet `shimmer` pulsé (`1500ms`) et message contextuel.
  - Skeletons dédiés : `SkeletonCard`, `SkeletonList`, `SkeletonDetail`, `SkeletonReader`.
  - Pas d'écran blanc bloquant.
* **Transposition Web** :
  - Remplacement strict des spinners plein écran par des **skeletons structurels CSS** (`MobbinSkeleton` avec gradient animé `@keyframes mobbin-shimmer`).
  - Optimistic UI sur l'ajout aux favoris (le marque-page s'illumine instantanément avant confirmation réseau).
  - Barre de progression linéaire discrète au sommet de l'écran (style NProgress / GitHub).

### C. État de Succès (Success & Confirmations)
* **Description** : L'action sollicitée par l'utilisateur s'est exécutée sans anomalie.
* **Comportement Mobile** :
  - `PaymentSuccessDialog` : Modal célébrant l'activation de l'abonnement avec confettis animés.
  - Snackbars flottants avec icône verte (`Icons.check_circle_rounded`) pour l'enregistrement du profil ou l'ajout d'un favori.
* **Transposition Web** :
  - Toast notifications unifiées en haut à droite (Sonner / Radix Toast) auto-fermantes en 3.5s.
  - Modale de confirmation de commande et génération immédiate de la facture PDF téléchargeable.

### D. État d'Erreur (Error & Exceptions)
* **Description** : Échec réseau, erreur serveur HTTP 500, validation formulaire rejetée, ou timeout.
* **Comportement Mobile** :
  - `OfflineError` : Carte rouge pâle avec bouton "Réessayer" (`ApiClient.retry`).
  - Affichage des messages d'erreur Strapi spécifiques sous les champs de saisie (ex: "Cet email est déjà utilisé").
* **Transposition Web** :
  - Messages d'erreur contextuels au niveau des champs (`aria-invalid="true"`, message d'aide rouge).
  - Écran d'erreur de route (Error Boundary React) avec possibilité de recharger la vue sans perdre la session.
  - Banner d'alerte en cas d'indisponibilité du backend avec bouton "Réessayer".

### E. État Vide (Empty State)
* **Description** : La ressource demandée ne contient aucun élément (recherche sans résultat, boîte à favoris vide, aucune notification).
* **Comportement Mobile** :
  - `SocialegEmptyState` : Cercle grisé avec icône thématique (taille 48px), titre en gras, message explicatif sur 2 lignes, et bouton d'action principal (ex: "Découvrir les textes", "Effacer les filtres").
* **Transposition Web** :
  - Empty state élégant aux standards Mobbin : illustration vectorielle ou icône épurée dans un conteneur border-dashed, suggestions de requêtes alternatives, et bouton de réinitialisation rapide.

### F. État Désactivé (Disabled)
* **Description** : Action non autorisée temporairement ou données requises incomplètes.
* **Comportement Mobile** : Bouton de validation grisé (`opacity: 0.5`) tant que le formulaire n'est pas valide (ex: email incorrect ou mot de passe < 6 caractères).
* **Transposition Web** : Bouton avec curseur `not-allowed`, contraste de couleur accessible (WCAG AA), et infobulle explicative sur le survol indiquant les champs manquants.

### G. État En Cours de Traitement (Pending / Background Progress)
* **Description** : Traitement long asynchrone (génération d'un rapport PDF lourd, téléchargement d'un code juridique de 500 articles en local).
* **Comportement Mobile** : Jauge linéaire de progression (`LinearProgressIndicator`) avec pourcentage d'avancement (0% à 100%).
* **Transposition Web** : Barre de progression animée dans une modale non bloquante ou indicateur dans la barre d'état inférieure, permettant à l'utilisateur de continuer à naviguer pendant le téléchargement.

### H. État Données Périmées (Stale While Revalidate)
* **Description** : Les données affichées proviennent du cache local alors qu'une nouvelle version est disponible sur le serveur.
* **Comportement Mobile** : Chargement silencieux en arrière-plan avec mise à jour automatique sans scintillement (`notifyListeners`).
* **Transposition Web** : Utilisation de React Query / SWR avec indicateur discret "Actualisé à l'instant" ou bouton "Une mise à jour juridique est disponible".

### I. État Accès Refusé / Verrouillé (Locked / Paywall State)
* **Description** : Consultation d'une ressource réservée aux abonnés PRO par un utilisateur gratuit.
* **Comportement Mobile** :
  - `PremiumPaywall` : Floutage progressif du texte de loi après le 3ème article avec dégradé `LinearGradient` (transparent vers blanc opaque).
  - Carte flottante mettant en avant les avantages PRO (hors-ligne, exports PDF illimités, assistance juridique).
  - Boutons "S'abonner maintenant" (Mobile Money ou CB).
* **Transposition Web** :
  - Overlay de floutage backdrop-blur avec teaser d'article.
  - Carte de conversion Mobbin PRO avec switch de tarification Annuel (économisez 20%) / Mensuel.

### J. État Session Expirée (Session Expired / 401 Unauthorized)
* **Description** : Le token JWT a expiré ou a été révoqué par le serveur.
* **Comportement Mobile** : Déconnexion silencieuse (`logout`), suppression des tokens de `FlutterSecureStorage`, et redirection vers l'écran d'accueil/login.
* **Transposition Web** : Intercepteur HTTP global (Axios/Fetch interceptor) détectant le code 401, ouverture d'une modale de ré-authentification rapide sans quitter la page ni perdre la simulation de calcul en cours.

---

## 2. Analyse des Cas Limites et Risques Techniques (Edge Cases)

| Cas Limite Identifié | Manifestation sur Mobile | Risque Technique sur le Web | Stratégie de Résolution Web |
| :--- | :--- | :--- | :--- |
| **1. Cold Start Render (Backend)** | Délai d'attente pouvant atteindre 30 à 45 secondes lors de la première requête matinale. | L'utilisateur Web quitte le site si le temps de réponse dépasse 3 secondes. | Définir un timeout à 35s avec écran d'attente pédagogique ("Réveil de la base juridique..."), et mise en place d'un ping cron daemon (Cloudflare Worker ou UptimeRobot) toutes les 14 minutes. |
| **2. Caractères Spéciaux & Diacritiques** | Recherche de termes avec accents (ex: "indemnité", "salarié", "n° 96-200"). | Requêtes SQL FTS5 ou RegExp échouant sur les apostrophes ou les accents. | Normalisation Unicode systématique (suppression des accents `NFD`, suppression des quotes simples, tokenisation en minuscules) côté client et serveur. |
| **3. Codes Juridiques Volumineux (DOM Stress)** | Le Code du Travail comporte des centaines d'articles. Afficher l'intégralité peut saturer la mémoire. | Sur le Web, insérer 1000 nœuds DOM lourds provoque un blocage du thread principal (jank) et ralentit le défilement. | **Virtualisation du défilement** (`@tanstack/react-virtual` ou `react-window`) pour ne rendre que les articles visibles dans le viewport. |
| **4. Interruption du Paiement Mobile Money** | L'utilisateur valide le paiement CinetPay mais ferme l'application avant le push USSD. | La commande reste au statut `pending` et l'utilisateur n'est pas crédité immédiatement. | Système de polling de vérification de paiement (`verify-payment`) avec fallback de confirmation par Webhook backend asynchrone côté Strapi. |
| **5. Déconnexion Réseau Brutale en cours de lecture** | L'utilisateur consulte un texte en zone blanche ou instable. | Erreurs 503 / Network Error non interceptées, page blanche. | Basculement automatique et transparent sur le cache local IndexedDB sans interruption de la lecture. |
| **6. Structures Juridiques Incomplètes** | Certains textes importés n'ont pas de Chapitres ou de Sections (passage direct de Titre à Article). | Exception de type `null pointer` ou clé manquante lors du rendu de l'arbre. | Validateurs Zod stricts avec valeurs par défaut (`nodes: []`, `articles: []`) et rendu conditionnel défensif. |
| **7. Quota de Stockage Local** | `sqflite` gère plusieurs dizaines de mégaoctets sans restriction sur mobile. | `localStorage` est limité à 5 Mo sur les navigateurs Web. | **Interdiction stricte de stocker les codes juridiques dans `localStorage`**. Utilisation obligatoire d'**IndexedDB** via `Dexie.js` (supportant plusieurs centaines de Mo). |
| **8. Multi-onglets et Concurrence de Session** | Non existant sur mobile natif. | L'utilisateur se déconnecte dans un onglet ou change son abonnement dans un autre. | Synchronisation inter-onglets via l'API `BroadcastChannel` ou l'événement `storage` de l'objet `window`. |

---

## 3. Matrice de Résilience et Règles de Validation des Formulaires

| Formulaire | Champs Critiques | Règles de Validation Strictes | Comportement en cas d'Incohérence |
| :--- | :--- | :--- | :--- |
| **Inscription** | Email, Mot de passe, Profil | Format email RFC 5322, MDP >= 8 car. avec 1 majuscule + 1 chiffre. | Message explicatif inline sous chaque champ en temps réel. |
| **Calcul STC** | Date embauche, Date rupture, Salaire moyen | Date rupture postérieure à date embauche ; Salaire > SMIG (75 000 FCFA). | Blocage du bouton "Calculer" avec message d'alerte contextuel. |
| **Calcul Préavis** | Ancienneté, Catégorie socio-professionnelle | Catégorie requise parmi : Ouvrier, Employé/Maîtrise, Cadre. | Sélection obligatoire via segmented-control ou combobox. |
| **Paiement CinetPay** | Numéro de téléphone Mobile Money | Format ivoirien strict à 10 chiffres (préfixes Orange: 07, MTN: 05, Wave/Moov: 01). | Auto-formatage du numéro avec drapeau CI et vérification de la longueur. |
| **Édition Actualité (Admin)** | Titre, Catégorie, Markdown | Titre >= 10 car., Markdown non vide, Image d'illustration valide. | Prévisualisation en direct double-panneau avec validation avant publication. |

