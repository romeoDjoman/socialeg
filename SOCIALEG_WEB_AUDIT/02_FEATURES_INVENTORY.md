# 📋 02_FEATURES_INVENTORY.md
## Inventaire Fonctionnel Exhaustif de Socialeg Mobile (Revue Qualité)

**Date de réalisation :** 2 Novembre 2026 (Revu le 2 Novembre 2026)  
**Source analysée :** Code source Flutter (`socialeg_mobile/lib/`) et Backend Laravel (`socialeg_laravel/`)  
**Objectif :** Documenter chaque fonctionnalité de manière rigoureuse, en distinguant impérativement ce qui est réellement opérationnel dans le code de ce qui est simulé ou prévu pour le Web.

> [!IMPORTANT]
> **Légende des Statuts de Mise en Œuvre :**
> - 🟢 **Opérationnel** : Code complet, logique métier active et vérifiée dans le code source.
> - 🟡 **Partiellement Implémenté** : Interface présente mais dépendances backend incomplètes ou actions partielles.
> - 🟠 **Simulé (Mock)** : Données factices ou service bouchonné (`MockPaymentService`, `isSubscribed => true`).
> - 🔵 **Prévu pour Socialeg Web** : Spécification métier établie (ex: Décrets STC) mais non codée en tant que calculateur interactif dans l'application mobile.
> - ⚪ **Non Vérifié** : Dépendance externe (passerelle bancaire réelle) non vérifiable sans clés de production actives.

---

## 📑 TABLE DES DOMAINES FONCTIONNELS

1. [Domaine 1 : Authentification, Onboarding & Gestion de Profil](#domaine-1--authentification-onboarding--gestion-de-profil)
2. [Domaine 2 : Accueil, Hub & Ticker d'Actualités](#domaine-2--accueil-hub--ticker-dactualités)
3. [Domaine 3 : Textes Officiels & Bibliothèque Juridique](#domaine-3--textes-officiels--bibliothèque-juridique)
4. [Domaine 4 : Lecteur Juridique Interactif Bipanneau](#domaine-4--lecteur-juridique-interactif-bipanneau)
5. [Domaine 5 : Actualités Juridiques & Veille Sociale](#domaine-5--actualités-juridiques--veille-sociale)
6. [Domaine 6 : Revues Juridiques, Doctrine & Décryptages](#domaine-6--revues-juridiques-doctrine--décryptages)
7. [Domaine 7 : Outils Pratiques & Simulateurs RH](#domaine-7--outils-pratiques--simulateurs-rh)
8. [Domaine 8 : Ma Box (Cartable Juridique & Signets)](#domaine-8--ma-box-cartable-juridique--signets)
9. [Domaine 9 : Moteur de Recherche Globale Multi-Entités](#domaine-9--moteur-de-recherche-globale-multi-entités)
10. [Domaine 10 : Lexique Juridique Ivoirien](#domaine-10--lexique-juridique-ivoirien)
11. [Domaine 11 : Monétisation, Abonnements & Paiements Locaux](#domaine-11--monétisation-abonnements--paiements-locaux)
12. [Domaine 12 : Notifications & Alertes Légales](#domaine-12--notifications--alertes-légales)
13. [Domaine 13 : Paramètres, Sécurité & Conformité](#domaine-13--paramètres-sécurité--conformité)
14. [Domaine 14 : Back-Office & Administration](#domaine-14--back-office--administration)

---

### DOMAINE 1 : Authentification, Onboarding & Gestion de Profil

#### 1.1 Parcours d'Onboarding
- **Nom :** Découverte & Onboarding initial
- **Objectif :** Présenter la proposition de valeur de Socialeg aux nouveaux utilisateurs (accès aux codes ivoiriens, calculatrices certifiées, veille sociale).
- **Utilisateurs concernés :** Tout premier visiteur (flag `has_seen_onboarding == false`).
- **Point d'entrée :** `presentation/app.dart` -> `presentation/screens/onboarding_screen.dart`.
- **Parcours utilisateur :**
  1. Affichage du carrousel de 3 slides animés avec illustrations et textes courts.
  2. Possibilité de glisser horizontalement ou d'appuyer sur "Suivant".
  3. Bouton "Passer" permettant d'aller directement à la fin.
  4. Sur la dernière slide, clic sur "Commencer" qui déclenche `auth.completeOnboarding()`.
  5. Redirection automatique vers l'écran d'authentification (`AuthScreen`).
- **Données affichées :** Titres, sous-titres et icônes des 3 piliers Socialeg.
- **Données créées/modifiées :** `has_seen_onboarding = true` enregistré dans `SharedPreferences`.
- **Règles métier :** L'onboarding ne s'affiche qu'une seule fois par installation.

#### 1.2 Connexion (Login)
- **Nom :** Connexion par identifiant et mot de passe
- **Objectif :** Authentifier un utilisateur existant et initialiser sa session sécurisée.
- **Point d'entrée :** `AuthScreen` (`_LoginView`).
- **Actions possibles :** Saisie e-mail / nom d'utilisateur, saisie mot de passe, masquage/affichage mot de passe, clic sur "Se connecter", clic sur "Mot de passe oublié ?", bascule vers "Créer un compte", accès démo 1-clic.
- **Données affichées :** Champs de saisie, messages d'erreur, profils de test rapide.
- **Données créées/modifiées :** `jwt_token` enregistré dans `FlutterSecureStorage`, objet `current_user` persisté dans `SharedPreferences`.
- **Règles métier :** Requête POST vers `/api/auth/local` avec identifiant et mot de passe.
- **Validations :**
  - Identifiant non vide.
  - Mot de passe non vide (au moins 6 caractères).
- **Gestion des erreurs :** 400 (Identifiants invalides), 403 (Compte bloqué), Timeout 35s (Serveur en veille).

#### 1.3 Inscription Multi-Profils (Register)
- **Nom :** Création de compte avec typage métier
- **Objectif :** Enregistrer un nouvel utilisateur en collectant ses informations professionnelles spécifiques au droit ivoirien.
- **Point d'entrée :** `AuthScreen` (`_RegisterView`).
- **Actions possibles :** Saisie nom, prénom, e-mail, téléphone avec indicatif pays (+225 Côte d'Ivoire par défaut), mot de passe, sélection du profil métier parmi 4 catégories, acceptation des CGU/Confidentialité.
- **Types de Profils supportés :**
  1. `INDIVIDUAL` (Particulier / Salarié)
  2. `STUDENT` (Étudiant en Droit — Université, Matricule, Année de promotion)
  3. `LAWYER` (Avocat / Magistrat — N° de toque, Barreau, Spécialisation, Cabinet)
  4. `COMPANY` (Entreprise / DRH — Raison sociale, N° CC/SIRET, Secteur, Fonction)
- **Règles métier :** Requête POST vers `/api/auth/local/register`.
- **Validations :** E-mail valide, numéro de téléphone normalisé E.164, mot de passe robuste, CGU cochées.

#### 1.4 Récupération et Réinitialisation de Mot de Passe
- **Nom :** Forgot & Reset Password
- **Objectif :** Permettre la réinitialisation de mot de passe par envoi d'un code OTP par SMS ou lien e-mail.
- **Point d'entrée :** `AuthScreen` (`_ForgotPasswordView` et `_ResetPasswordView`).
- **Actions possibles :** Saisie de l'e-mail ou numéro de téléphone, saisie du code reçu à 6 chiffres, saisie du nouveau mot de passe et confirmation.
- **Validations :** Code OTP à 6 chiffres numérique, nouveau mot de passe identique à la confirmation.

---

### DOMAINE 2 : Accueil, Hub & Ticker d'Actualités

#### 2.1 Bandeau Défilant (News Ticker)
- **Nom :** Fil d'alerte défilant en temps réel
- **Objectif :** Attirer l'attention de l'utilisateur sur les dernières parutions officielles urgentes (ex: Arrêté SMIG, Réforme des retraites CNPS).
- **Point d'entrée :** Haut du `HomeTab`.
- **Comportement & Règles métier :**
  - Animation de défilement continu linéaire via un `ScrollController` animé en boucle.
  - Clic sur une alerte : ouverture immédiate de l'article d'actualité correspondant.
  - Masquable temporairement via icône de fermeture.

#### 2.2 Section "À la une" & Dernières Actualités
- **Nom :** Showcase d'actualités d'accueil
- **Objectif :** Présenter les actualités majeures avec badges de catégorie colorés (Législation, Jurisprudence, Économie & Social, Fiscal).
- **Données affichées :** Image mise en avant, titre, extrait, badge de catégorie, temps de lecture estimé (`_getReadTime`), date formatée en français.
- **Actions :** Tap sur la carte pour ouvrir `NewsDetailScreen`.

#### 2.3 Raccourcis des Domaines Légaux
- **Nom :** Grille des domaines légaux sur l'accueil
- **Objectif :** Accès direct aux deux piliers du droit social ivoirien : *Droit du Travail* et *Prévoyance Sociale*.
- **Actions :** Clic sur un domaine -> ouverture de `LegalDomainScreen(domain: domain)`.

---

### DOMAINE 3 : Textes Officiels & Bibliothèque Juridique

#### 3.1 Catalogue des Domaines Légaux
- **Nom :** Bibliothèque des ressources juridiques
- **Point d'entrée :** Onglet 1 (`LegalResourcesTab`).
- **Données affichées :** Liste des domaines avec icône, couleur thématique, titre et description.
- **Actions :** Pull-to-refresh (`onRefresh`), clic sur un domaine pour explorer ses textes.

#### 3.2 Liste des Textes par Domaine (`LegalDomainScreen`)
- **Nom :** Explorateur documentaire d'un domaine
- **Point d'entrée :** `LegalDomainScreen`.
- **Fonctionnalités :**
  - **Filtres par Type :** Boutons horizontaux : `TOUT`, `CODE`, `LOI`, `DÉCRET`, `ARRÊTÉ`, `CONVENTION`, `ORDONNANCE`.
  - **Recherche In-Domain :** Champ de recherche filtrant instantanément par titre et description.
  - **Cartes Documentaires :** Affichage du statut officiel (*En vigueur*, *Abrogé*, *Modifié*), de la date de promulgation, du nombre total d'articles, et badge *Premium*.
  - **Bouton de Signet :** Ajout direct du document entier à "Ma Box".

---

### DOMAINE 4 : Lecteur Juridique Interactif Bipanneau

#### 4.1 Arborescence Structurée (TOC - Sommaire Interactif)
- **Nom :** Table des matières hiérarchique
- **Fichier clé :** `interactive_document_reader_screen.dart` (1 398 lignes).
- **Structure supportée :**
  - Niveau 1 : `LIVRE`
  - Niveau 2 : `TITRE`
  - Niveau 3 : `CHAPITRE`
  - Niveau 4 : `SECTION`
  - Niveau 5 : `ARTICLE`
- **Comportement :**
  - Défilement synchronisé bidirectionnel : le scroll dans le texte met à jour l'élément actif dans le sommaire ; le clic sur une section du sommaire fait défiler le lecteur via `ItemScrollController.scrollTo()`.
  - Sur mobile, le sommaire s'ouvre dans un `Drawer` ; sur écran large, il forme un panneau latéral gauche fixe.

#### 4.2 Recherche Plein-Texte In-Document
- **Nom :** Recherche intra-documentaire avec surlignage
- **Fonctionnalités :**
  - Recherche en direct avec mise en surbrillance des occurrences.
  - Boutons "Suivant" et "Précédent" pour sauter de résultat en résultat.
  - Compteur de correspondances (`Résultat X sur Y`).
  - Filtres de recherche granulaires : cocher/décocher recherche dans les numéros d'articles, dans les titres, dans les sections.

#### 4.3 Réglages d'Affichage Typographique (`ReaderSettingsSheet`)
- **Nom :** Panneau de confort de lecture
- **Paramètres modifiables :**
  - Taille de la police de 12pt à 24pt via un slider.
  - Choix de la famille de police : Sans-serif (`Inter`), Serif (`Merriweather`), Monospace.
  - Thème de fond : Blanc éclatant (`light`), Papier Sépia (`sepia`), Noir profond (`dark`).
  - Interligne réglable (1.2 à 2.0).

#### 4.4 Copie Enrichie & Citation Juridique Automatique
- **Nom :** Copie avec métadonnées légales
- **Règle métier :** Lors de la sélection d'un texte ou clic sur "Copier", le presse-papier reçoit le texte enrichi de sa citation légale officielle :
  > *"Article 14.1 — Loi n° 2015-532 portant Code du Travail de Côte d'Ivoire. Source : Socialeg (https://socialeg.com)"*

#### 4.5 Export PDF Certifié & Partage
- **Nom :** Générateur de document PDF officiel
- **Fichier :** `core/services/pdf_service.dart`.
- **Règles métier :** Génération d'un document vectoriel paginé avec en-tête officiel Socialeg, filigrane discret, numérotation des pages, sommaire et texte des articles.

#### 4.6 Téléchargement & Cache Hors-Ligne (`OfflineService`)
- **Nom :** Mode hors-ligne SQLite
- **Fonctionnalités :**
  - Téléchargement du texte complet et de sa structure JSON dans SQLite local.
  - Indexation automatique dans la table FTS5 `articles_fts` pour permettre une recherche ultra-rapide sans aucune connexion Internet.
  - Indicateur visuel d'état : *Non téléchargé*, *En cours*, *Téléchargé (Disponible hors-ligne)*.

---

### DOMAINE 5 : Actualités Juridiques & Veille Sociale

#### 5.1 Flux d'Actualités Juridiques
- **Point d'entrée :** Onglet 0 (`NewsTab`).
- **Données :** Titre, extrait, contenu Markdown/HTML, auteur, date, catégorie, image d'illustration.
- **Catégories :** `LÉGISLATION`, `JURISPRUDENCE`, `ÉCONOMIE & SOCIAL`, `FISCALITÉ`, `FLASH INFO`.
- **Actions :** Consultation détaillée (`NewsDetailScreen`), ajout aux favoris, partage.

---

### DOMAINE 6 : Revues Juridiques, Doctrine & Décryptages

#### 6.1 Décryptages d'Experts (`AnalysesTab` - Vue 1)
- **Objectif :** Fournir des analyses de fond rédigées par des avocats et professeurs de droit sur l'application pratique des lois ivoiriennes.
- **Données affichées :** Titre, résumé, profil de l'expert (nom, photo, titre), temps de lecture, date, statut Premium.
- **Verrouillage :** Si l'utilisateur n'est pas abonné, affichage de l'aperçu (2 premiers paragraphes) suivi du composant `PremiumPaywall`.

#### 6.2 Revues Périodiques & Magazines (`AnalysesTab` - Vue 2)
- **Objectif :** Mettre à disposition les numéros trimestriels de la revue Socialeg au format digital et PDF.
- **Données :** Couverture du numéro, titre, mois/année d'édition, sommaire des articles, bouton de lecture et de téléchargement PDF.

---

### DOMAINE 7 : Outils Pratiques & Simulateurs RH

#### 7.1 Fiches Pratiques & Guides d'Experts `[🟢 Opérationnel]`
- **Point d'entrée :** `ToolsTab` (Catégorie `FICHE D'EXPERT`).
- **Contenu :** Guides pas-à-pas pour la gestion du personnel : procédure disciplinaire, gestion des congés maternité, calcul des heures supplémentaires.
- **Modèle sous-jacent :** `Tool` (`contentHtml`, `description`, `author`).

#### 7.2 Modèles de Contrats & Courriers Téléchargeables `[🟢 Opérationnel]`
- **Catégorie :** `MODÈLES & CONTRATS`.
- **Modèles disponibles :**
  - Contrat de travail à durée indéterminée (CDI standard CI)
  - Contrat à durée déterminée (CDD avec motif précis)
  - Lettre de convocation à entretien préalable
  - Lettre de licenciement avec préavis
  - Protocole d'accord de rupture conventionnelle
  - Certificat de travail officiel
- **Formats supportés :** Fichiers externes ou URLs distantes (DOCX et PDF via `fileUrl`).
- **Règles d'accès :** Accès réservé aux abonnés (badge Pro/Business).

#### 7.3 Simulateur d'Indemnités de Licenciement (Décret n° 96-200) `[🔵 Prévu pour Socialeg Web]`
> [!NOTE]
> **Précision Critique d'Audit :**
> Dans l'application Socialeg Mobile, il **n'existe aucun formulaire réactif interactif** pour calculer l'indemnité de licenciement. Les règles ci-dessous sont issues des décrets légaux ivoiriens référencés dans la base documentaire et constituent le cahier des charges du calculateur à développer pour Socialeg Web.
- **Règles de Calcul Officielles Ivoiriennes :**
  - **Salaire de référence :** Moyenne des 12 derniers mois de salaires bruts précédant la rupture (primes et gratifications incluses au prorata).
  - **Barème légal d'ancienneté (Décret 96-200) :**
    - De 1 à 5 ans : **30%** du salaire global mensuel moyen par année d'ancienneté.
    - De 6 à 10 ans : **35%** du salaire global mensuel moyen par année d'ancienneté.
    - Au-delà de 10 ans : **40%** du salaire global mensuel moyen par année d'ancienneté.
  - Calcul au prorata exact des mois et jours d'ancienneté.

#### 7.4 Simulateur de Préavis (Décret n° 96-201) `[🔵 Prévu pour Socialeg Web]`
> [!NOTE]
> **Précision Critique d'Audit :**
> Ce simulateur fait partie de la suite métier à intégrer sur le Web (Split-screen Workbench), mais n'est pas codé comme interface interactive dans Socialeg Mobile.
- **Règles métier :** Durée du préavis déterminée par la catégorie professionnelle et l'ancienneté :
  - Ouvriers / Employés : 1 mois (jusqu'à 6 ans), 2 mois (de 6 à 11 ans), 3 mois (au-delà).
  - Agents de maîtrise / Techniciens : 2 mois (jusqu'à 6 ans), 3 mois (au-delà).
  - Cadres et assimilés : 3 mois (jusqu'à 6 ans), 4 mois (au-delà).
- Option : Préavis exécuté (non indemnisé) ou non exécuté (indemnité compensatrice égale aux salaires bruts correspondants).

#### 7.5 Simulateur de Solde de Tout Compte (STC) Global
- **Agrégation des Postes :**
  1. Reliquat du salaire du mois en cours
  2. Indemnité compensatrice de congés payés acquis non pris (2.2 jours par mois travaillé)
  3. Prorata de la gratification annuelle (Convention Collective : 75% du salaire de base minimum catégoriel)
  4. Indemnité compensatrice de préavis (si applicable)
  5. Indemnité légale ou conventionnelle de licenciement
  6. Déductions : acomptes perçus, prêts d'entreprise
- **Sortie :** Synthèse détaillée poste par poste + génération du reçu pour solde de tout compte certifié en PDF.

---

### DOMAINE 8 : Ma Box (Cartable Juridique & Signets)

#### 8.1 Enregistrement Universel
- **Nom :** Système de favoris centralisé
- **Entités supportées :**
  1. `BookmarkType.article` (Article unitaire de loi)
  2. `BookmarkType.document` (Texte légal complet)
  3. `BookmarkType.news` (Article d'actualité)
  4. `BookmarkType.analysis` (Décryptage d'expert)
  5. `BookmarkType.magazine` (Revue juridique)
  6. `BookmarkType.tool` (Modèle ou outil)
- **Fonctionnalités :**
  - Ajout/retrait instantané via le composant `BookmarkButton`.
  - Tri par date d'enregistrement.
  - Filtrage par type d'élément dans `BoxScreen`.
  - Synchronisation cloud bidirectionnelle via `GET /api/user-box-items` et `POST /api/user-box-items`.

---

### DOMAINE 9 : Moteur de Recherche Globale Multi-Entités

#### 9.1 Recherche Universelle en Direct (`GlobalSearchScreen`)
- **Nom :** Recherche globale fédérée
- **Point d'entrée :** Icône loupe dans le header de `MainTabScreen`.
- **Comportement technique :**
  - Débounce de 500ms sur la saisie pour éviter de saturer le serveur.
  - Envoi simultané des requêtes de recherche sur 4 à 5 endpoints :
    - `/api/legal-articles?filters[content][$containsi]=query`
    - `/api/legal-documents?filters[title][$containsi]=query`
    - `/api/news?filters[title][$containsi]=query`
    - `/api/analyses?filters[title][$containsi]=query`
  - Fusion des résultats avec typage `SearchResultItem`.
  - Surlignage dynamique des termes trouvés en gras et sur fond coloré.
  - Clic sur un résultat -> redirection contextuelle directe vers le lecteur avec positionnement sur l'article exact trouvé.

---

### DOMAINE 10 : Lexique Juridique Ivoirien

#### 10.1 Dictionnaire des Termes Légaux
- **Point d'entrée :** `LexiconScreen`.
- **Données affichées :** Liste alphabétique des termes juridiques (ex: *Forclusion*, *Faute lourde*, *Rupture abusive*, *Prescription biennale*).
- **Cartes extensibles :** Clic sur un terme pour dérouler sa définition détaillée, son contexte légal et ses références aux articles du Code du travail.
- **Recherche :** Filtrage en temps réel dans les termes et définitions.

---

### DOMAINE 11 : Monétisation, Abonnements & Paiements Locaux

#### 11.1 Grille Tarifaire & Plans `[🟢 Opérationnel (UI)]`
- **Point d'entrée :** `SubscriptionScreen` ou déclenchement d'un `PremiumPaywall`.
- **Plans Disponibles :**
  1. **Starter** : 5 000 FCFA / mois (accès complet aux textes officiels, veille sociale).
  2. **Professionnel** : 15 000 FCFA / trimestre (-15%, accès aux simulateurs et modèles de contrats).
  3. **Business** : 50 000 FCFA / an (-20%, 3 accès simultanés, support 24/7).

#### 11.2 Passerelles de Paiement Intégrées `[🟠 Simulé en Local / ⚪ Non Vérifié en Prod]`
> [!WARNING]
> **Précision Critique d'Audit :**
> - Le service `payment_service.dart` utilise la classe `MockPaymentService` qui simule une réponse de succès après un `Future.delayed(Duration(seconds: 2))`.
> - Dans `subscription_provider.dart`, les endpoints `/payments/initiate` et `/subscriptions/subscribe` sont appelés, mais ne sont pas enregistrés dans le backend Laravel local (seul Stripe Checkout existe dans `SubscriptionController.php`).
> - Dans `auth_provider.dart`, la propriété `isSubscribed` est hardcodée à `true` (`// Bypass subscription check for development/testing`).
- **Paiement Mobile Money via CinetPay :**
  - Orange Money Côte d'Ivoire
  - MTN Mobile Money Côte d'Ivoire
  - Wave Côte d'Ivoire
  - Moov Money Côte d'Ivoire
  - Saisie du numéro de téléphone et validation par notification USSD sur le téléphone du client.
- **Paiement Carte Bancaire via Stripe :**
  - Présentation de la feuille de paiement native Stripe (`Stripe.instance.presentPaymentSheet()`).
  - Cartes VISA, Mastercard.
- **Validation Backend :** Appel à `/api/subscriptions/verify-payment` pour activer immédiatement le statut abonné sur le compte utilisateur.

---

### DOMAINE 12 : Notifications & Alertes Légales

#### 12.1 Notifications Push & Centre d'Alertes
- **Technologies :** Firebase Cloud Messaging (FCM) + `NotificationsProvider`.
- **Types de Notifications :**
  - `LEGAL_REFORM` : Nouvelle loi ou arrêté promulgué
  - `NEWS_FLASH` : Actualité sociale majeure
  - `SUBSCRIPTION` : Expiration proche ou confirmation de paiement
  - `SYSTEM` : Maintenance ou mise à jour de l'application
- **Actions :** Consultation de la liste, badge de notification non lue, marquage comme lu au clic, ouverture du contenu lié.

---

### DOMAINE 13 : Paramètres, Sécurité & Conformité

#### 13.1 Écran de Paramètres & Préférences (`SettingsTab`)
- **Modules de Réglage :**
  - Profil utilisateur & fonction
  - Sécurité & Mot de passe
  - Gestion de l'abonnement & Facturation
  - Moyens de paiement enregistrés
  - Préférences de notifications par thématique
  - Thème (Clair / Sombre / Automatique)
  - Langue de l'interface
  - Paramètres de cookies et consentement
  - Formulaire de contact & FAQ
  - Mentions légales et politique de confidentialité (APDP CI / RGPD)
  - Déconnexion sécurisée

---

### DOMAINE 14 : Back-Office & Administration

#### 14.1 Tableau de Bord Administrateur (`AdminDashboardScreen`)
- **Point d'entrée :** Route `/admin`.
- **Conditions d'accès :** Utilisateur avec rôle `admin` ou `editor`.
- **Données :** Indicateurs statistiques en temps réel : nombre total d'actualités publiées, nombre d'utilisateurs inscrits, nombre d'abonnements actifs.

#### 14.2 Gestionnaire d'Actualités (`AdminNewsListScreen` & `AdminNewsEditorScreen`)
- **Fonctionnalités :**
  - Liste des actualités avec filtre de statut (Brouillon, Publié, Archivé).
  - Formulaire de création et édition d'actualité : Titre, extrait, corps de texte, catégorie, upload d'image, date de publication, switch de mise en avant "À la une".
  - Suppression et archivage d'articles.

