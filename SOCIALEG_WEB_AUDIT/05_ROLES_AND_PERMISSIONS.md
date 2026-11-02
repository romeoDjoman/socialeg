# 05 — Audit des Rôles et Permissions

Ce document constitue la matrice exhaustive des rôles, profils professionnels et permissions identifiés dans l'application **Socialeg Mobile** et projetés pour **Socialeg Web**. Il s'appuie sur le code source réel (`auth_provider.dart`, `subscription_provider.dart`, `admin_sidebar.dart`, `app_router.dart`, `premium_paywall.dart`).

---

## 1. Typologie des Rôles et Profils Utilisateurs

Dans l'architecture Socialeg (Strapi & Flutter), il existe deux dimensions orthogonales qui régissent les droits :
1. **Le Statut d'Abonnement et d'Authentification (Niveau d'Accès)** :
   - `VISITOR` (Non connecté / Invité)
   - `FREE_USER` (Compte gratuit enregistré, non abonné)
   - `PRO_SUBSCRIBER` (Abonné payant actif — `subscriptionStatus: "active"`)
   - `ADMIN` (Administrateur système / Rédacteur juridique)
2. **Le Profil Métier / Déclaration Professionnelle (`profileType`)** :
   - `particulier` / `INDIVIDUAL` (Salarié, chercheur d'emploi)
   - `etudiant` / `STUDENT` (Étudiant en droit)
   - `juriste` / `LAWYER` (Avocat, magistrat, juriste d'entreprise, conseil juridique)
   - `entreprise` / `COMPANY` (DRH, gérant de PME, employeur)

---

## 2. Matrice d'Accès Globale aux Écrans et Modules

| Module / Écran | Visiteur (Guest) | Gratuit (Free) | Étudiant (Gratuit) | Pro (Abonné) | Administrateur |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Onboarding & Splash** | ✅ | ✅ (bypassable) | ✅ (bypassable) | ✅ (bypassable) | ✅ (bypassable) |
| **Authentification (Login/Register/Reset)** | ✅ | ℹ️ Connecté | ℹ️ Connecté | ℹ️ Connecté | ℹ️ Connecté |
| **Accueil (Fil d'actu, accès rapide)** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Lecteur Juridique (Codes officiels)** | ⚠️ 3 premiers articles / titre | ⚠️ 3 premiers articles / titre | ⚠️ 5 premiers articles / titre | ✅ Illimité | ✅ Illimité |
| **Recherche Globale (FTS5 / En ligne)** | ✅ Résultats tronqués | ✅ Résultats standards | ✅ Résultats standards | ✅ Complet + filtres avancés | ✅ Complet |
| **Lexique Juridique (Définitions)** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Simulateur Licenciement (STC)** | ✅ Calcul simple | ✅ Calcul complet | ✅ Calcul complet | ✅ Calcul complet + Export PDF | ✅ Calcul complet + Export PDF |
| **Simulateur Préavis & Congés** | ✅ Calcul simple | ✅ Calcul complet | ✅ Calcul complet | ✅ Calcul complet + Export PDF | ✅ Calcul complet + Export PDF |
| **Barème SMIG & Heures Sup** | ✅ Consultation | ✅ Consultation | ✅ Consultation | ✅ Barème complet + calculs | ✅ Barème complet + calculs |
| **Gestion des Favoris (Boîte à outils)** | ❌ Modale login | ✅ Limité (max 10) | ✅ Limité (max 20) | ✅ Illimité + dossiers | ✅ Illimité |
| **Téléchargement Hors-ligne (Offline SQLite)** | ❌ Paywall | ❌ Paywall | ❌ Paywall | ✅ Téléchargement intégral | ✅ Téléchargement intégral |
| **Analyses & Décryptages Juridiques** | ⚠️ Teaser 100 mots | ⚠️ Teaser 100 mots | ⚠️ 1 article / semaine | ✅ Accès intégral | ✅ Accès intégral |
| **Demande de Mise en Relation Expert** | ❌ Modale login | ⚠️ Formulaire standard | ⚠️ Formulaire standard | ✅ Traitement prioritaire | ✅ Gestion des demandes |
| **Gestion Profil & Sécurité** | ❌ Non dispo | ✅ Modifiable | ✅ Modifiable | ✅ Modifiable | ✅ Modifiable |
| **Souscription & Facturation** | ✅ Accès paywall | ✅ Souscription dispo | ✅ Tarif réduit (étudiant) | ✅ Gestion abonnement actif | ✅ Accès |
| **Back-Office Admin (`/admin`)** | ❌ 403 Forbidden | ❌ 403 Forbidden | ❌ 403 Forbidden | ❌ 403 Forbidden | ✅ Accès complet |

---

## 3. Détail des Rôles et Niveaux d'Habilitation

### A. Visiteur Non Authentifié (`VISITOR`)
* **Définition** : Utilisateur qui n'a pas encore créé de compte ou qui n'est pas connecté.
* **Point d'entrée** : Découverte via URL publique ou premier lancement.
* **Données consultables** :
  - Textes d'actualité publics et résumés d'analyses.
  - Définitions du lexique juridique.
  - Structure de la table des matières des codes juridiques (titres et chapitres).
  - Trois premiers articles d'un titre de loi (mode teaser).
  - Outils de calcul en mode simulation rapide (sans sauvegarde).
* **Données modifiables** :
  - Préférences locales non synchronisées (thème sombre/clair en local, cookies).
* **Restrictions strictes** :
  - Interdiction de mettre des articles en favoris (redirigé vers `/auth`).
  - Interdiction d'exporter des fiches de calcul ou rapports PDF.
  - Interdiction de télécharger les codes pour consultation hors-ligne.
  - Paywall modal affiché dès la tentative d'ouverture du 4ème article d'un code.

---

### B. Utilisateur Gratuit Enregistré (`FREE_USER`)
* **Définition** : Utilisateur titulaire d'un compte validé avec `subscriptionStatus: "inactive"` ou `free`.
* **Données consultables** :
  - Tout ce qui est accessible au Visiteur.
  - Historique de ses propres simulations de calcul récentes (stocké en cache local).
  - Jusqu'à 10 favoris dans sa boîte à outils personnelle.
* **Données modifiables** :
  - Informations de son profil (Prénom, Nom, Téléphone, Avatar, Mot de passe).
  - Gestion de ses 10 favoris.
  - Soumission d'une demande de contact / mise en relation expert.
* **Restrictions strictes** :
  - Pas d'accès au texte intégral des articles de loi au-delà du quota découverte.
  - Pas d'export PDF officiel des simulations STC.
  - Pas de téléchargement de la base juridique hors-ligne.
  - Paywall incitatif systématique sur les fonctionnalités premium.

---

### C. Profil Étudiant en Droit (`STUDENT`)
* **Définition** : Utilisateur inscrit ayant déclaré `profileType: "etudiant"` avec métadonnées académiques (`university`, `studentId`, `graduationYear`).
* **Avantages prévus** :
  - Accès étendu au lexique et aux définitions de doctrine.
  - Quota découverte légèrement supérieur (5 articles de loi par titre).
  - Éligibilité à la formule d'abonnement étudiant à tarif préférentiel (ex: 5 000 FCFA/an au lieu de 25 000 FCFA/an).
* **Restrictions** :
  - Mêmes restrictions que `FREE_USER` sur le téléchargement hors-ligne et les exports PDF professionnels tant que l'abonnement étudiant n'est pas souscrit.

---

### D. Abonné Professionnel (`PRO_SUBSCRIBER`)
* **Définition** : Utilisateur dont le compte affiche `subscriptionStatus: "active"` (validé via CinetPay Mobile Money ou Stripe CB).
* **Données consultables** :
  - **Intégralité des textes juridiques ivoiriens sans restriction de volume.**
  - Toutes les analyses doctrinales et décryptages jurisprudentiels.
  - Tous les barèmes conventionnels et arrêtés d'application.
* **Données modifiables & Actions autorisées** :
  - Téléchargement et synchronisation intégrale de la base SQLite pour consultation hors-ligne complète.
  - Favoris illimités, organisation par dossiers thématiques.
  - Exportation PDF haute fidélité avec filigrane officiel et récapitulatif détaillé des calculs STC.
  - Priorité de traitement pour les demandes d'expertise juridique.
  - Gestion de l'abonnement (consultation de date d'échéance, renouvellement, historique de factures).
* **Restrictions** :
  - Pas d'accès au tableau de bord d'administration système (`/admin`).

---

### E. Administrateur Système & Rédacteur (`ADMIN`)
* **Définition** : Utilisateur disposant du rôle Strapi `Administrator` ou d'un flag spécifique dans les métadonnées JWT.
* **Écrans dédiés** :
  - Module `/admin` avec sidebar d'administration desktop.
  - Dashboard récapitulatif des indicateurs clés (nombre d'utilisateurs, abonnements actifs, articles publiés).
  - Liste de gestion des actualités (`/admin/news`).
  - Éditeur d'actualités et publications juridiques (`/admin/news/editor`).
  - Gestion des utilisateurs et rôles (`/admin/users` - en prévision).
* **Données modifiables** :
  - Création, mise à jour, dépublication et suppression des actualités.
  - Import et mise à jour des structures de textes légaux.
  - Consultation des journaux d'activité et des demandes de support.

---

## 4. Matrice Détaillée des Actions et Droits CRUD

| Entité / Donnée | VISITOR | FREE_USER | PRO_SUBSCRIBER | ADMIN |
| :--- | :---: | :---: | :---: | :---: |
| **Articles de Loi** | Read (partiel) | Read (partiel) | Read (intégral) | CRUD complet |
| **Lexique** | Read | Read | Read | CRUD complet |
| **Actualités** | Read | Read | Read | CRUD complet |
| **Simulations STC** | Create (volatile) | Create, Read local | Create, Read, Export PDF | Create, Read, Test |
| **Favoris (Bookmarks)** | None | Create, Read, Delete (max 10) | CRUD illimité | CRUD personnel |
| **Cache Hors-ligne** | None | None | Create, Read, Delete, Sync | Create, Read, Debug |
| **Abonnements** | Create (Paiement) | Create (Paiement) | Read, Renew, Cancel | Read all, Refund, Grant |
| **Utilisateurs** | None | Read self, Update self | Read self, Update self | CRUD all |

---

## 5. Règles de Sécurité Frontend et Backend

1. **Validation Côté Client (Web)** :
   - Mise en place de `RoleGuard` et `SubscriptionGuard` sur les routes Next.js / React Router.
   - Les routes `/admin/*` doivent rediriger immédiatement vers `/login` ou un écran 403 si le token JWT ne contient pas les attributs d'administration.
   - Les boutons d'export PDF et de téléchargement hors-ligne affichent un badge `PRO` doré pour les utilisateurs gratuits, ouvrant le modal de souscription plutôt que l'action protégée.
2. **Validation Côté Serveur (Strapi / Laravel)** :
   - Toute requête vers `/articles/:id` sans header `Authorization: Bearer <valid_pro_token>` doit tronquer le contenu du texte à 250 caractères et omettre les annexes.
   - Toute requête vers `/export-stc-pdf` doit valider la validité de l'abonnement en base de données avant de générer le binaire PDF.
3. **Persistance Sécurisée des Sessions** :
   - Remplacement de `FlutterSecureStorage` par un cookie HTTP-Only sécurisé (`SameSite=Strict; Secure`) ou `localStorage` chiffré pour le token JWT sur le Web.
   - Détection de l'expiration du token (HTTP 401) avec redirection fluide vers la page d'authentification sans perte du contexte de lecture en cours.

