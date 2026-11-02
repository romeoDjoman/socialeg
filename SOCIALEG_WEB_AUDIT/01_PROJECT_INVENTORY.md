# 📁 01_PROJECT_INVENTORY.md
## Audit Exhaustif de Socialeg Mobile — Inventaire du Projet & Architecture

**Date de réalisation :** 2 Novembre 2026  
**Cible analysée :** `socialeg_mobile/` (Application Flutter cross-platform iOS & Android)  
**Objectif :** Établir l'inventaire complet de la structure, des fichiers, des modules, des dépendances et de la stack technologique de l'application mobile en vue de sa transposition intégrale sur le Web.

---

### 1. Vue d'Ensemble Technologique

L'application **Socialeg Mobile** est développée avec le framework **Flutter** (Dart `>=3.0.0 <4.0.0`), conçue pour cibler nativement iOS, Android et le Web.

| Composant | Technologie / Librairie | Version | Rôle & Usage |
| :--- | :--- | :--- | :--- |
| **Framework UI** | Flutter SDK | `>=3.0.0` | Moteur de rendu déclaratif multiplateforme |
| **State Management** | `provider` | `^6.1.1` | 14 `ChangeNotifier` providers enregistrés à la racine |
| **Routage & Deep Linking** | `go_router` | `^12.1.1` | Routage déclaratif, ShellRoute admin, parsing des URLs et paramètres |
| **Icônes** | `lucide_icons` | `^0.257.0` | Pack d'icônes vectorielles cohérent |
| **Animations** | `flutter_animate` | `^4.2.0-hotfix.1` | Effets de fade-in, slide, shimmer et micro-interactions |
| **Typographie** | `google_fonts` | `^6.1.0` | Polices `Plus Jakarta Sans`, `Inter`, polices avec et sans empattement |
| **Réseau HTTP** | `http` | `^1.6.0` | Client REST HTTP avec gestion des en-têtes et timeouts |
| **Images & Cache** | `cached_network_image` | `^3.3.0` | Mise en cache locale des visuels d'actualités et couvertures |
| **Persistance Clé-Valeur** | `shared_preferences` | `^2.2.2` | Préférences utilisateur, statut d'onboarding, historique |
| **Stockage Sécurisé** | `flutter_secure_storage` | `^8.1.0` | Stockage chiffré du token JWT et des identifiants utilisateur |
| **Base Locale SQLite** | `sqflite` | `^2.4.2+1` | Base embarquée offline avec table virtuelle FTS5 (`articles_fts`) |
| **Paiements Carte** | `flutter_stripe` | `^12.0.0` | PaymentSheet Stripe pour cartes bancaires internationales |
| **Paiements Mobile Money**| `cinetpay` | `^1.0.8` | Passerelle de paiement locale (Orange Money, MTN, Wave, Moov) |
| **Génération PDF** | `pdf` & `printing` | `^3.12.0` / `^5.14.3`| Rendu PDF vectoriel A4 officiel et partage/impression |
| **Notifications Push** | `firebase_core` & `firebase_messaging` | `^3.1.0` / `^15.0.0` | Gestion FCM, réception de push en tâche de fond |
| **Listes Défilantes Virtuelles**| `scrollable_positioned_list` | `^0.3.8` | Défilement direct vers un article ciblé dans les longs textes |
| **Rendu HTML/Markdown** | `flutter_html` | `^3.0.0` | Rendu des blocs de texte et notes de bas de page |
| **Partage Natif** | `share_plus` | `^13.0.0` | Feuille de partage système iOS/Android pour articles et fiches |
| **Saisie Téléphonique CI**| `intl_phone_field` | `^3.2.0` | Sélecteur de pays avec masque et validation Côte d'Ivoire (+225) |

---

### 2. Organisation de l'Arborescence du Code (`lib/`)

L'architecture suit une organisation modulaire par couches (Layered Architecture) couplée à une séparation par contextes métier :

```
socialeg_mobile/lib/
├── main.dart                                   # Point d'entrée, initialisation MultiProvider, thème & bootstrap
├── test_reader.dart                            # Script de validation de lecture
├── admin/                                      # Module d'Administration & Back-Office
│   └── presentation/
│       ├── layouts/admin_layout.dart           # Layout scaffold avec barre latérale pour grands écrans
│       ├── screens/
│       │   ├── dashboard/admin_dashboard_screen.dart   # Statistiques clés (articles, abonnés, utilisateurs)
│       │   └── news/
│       │       ├── admin_news_list_screen.dart         # Gestion des actualités (liste, tri, suppression)
│       │       └── admin_news_editor_screen.dart       # Formulaire d'édition / publication d'actualités
│       └── widgets/
│           ├── admin_sidebar.dart              # Navigation latérale du back-office
│           ├── desktop_restriction_view.dart   # Blocage sur écran mobile (< 1024px) avec message explicatif
│           └── status_badge.dart               # Badge visuel de statut de publication
├── contexts/                                   # Gestionnaires d'État (Providers ChangeNotifier)
│   ├── analysis_provider.dart                  # État des revues, décryptages et fiches d'experts
│   ├── article_provider.dart                   # État de lecture des articles unitaires
│   ├── auth_provider.dart                      # Authentification, session JWT, rôles, statut d'abonnement
│   ├── box_provider.dart                       # Gestion de "Ma Box" (favoris, signets et synchronisation)
│   ├── expert_provider.dart                    # Répertoire des experts et auteurs de doctrine
│   ├── global_search_provider.dart             # Moteur de recherche globale fédérée multi-entités
│   ├── legal_resource_provider.dart            # Textes légaux, arborescence interactive (Livre/Titre/Chapitre/Article)
│   ├── lexicon_provider.dart                   # Dictionnaire juridique et définitions
│   ├── magazine_provider.dart                  # Revues périodiques et éditions
│   ├── news_provider.dart                      # Fil d'actualité juridique et réformes
│   ├── notifications_provider.dart             # Notifications in-app et alertes non-lues
│   ├── resource_provider.dart                  # Domaines légaux (Travail, Prévoyance)
│   ├── subscription_provider.dart              # Gestion des abonnements et flux de paiement Stripe/CinetPay
│   └── tools_provider.dart                     # Calculateurs, simulateurs STC, modèles et guides
├── core/                                       # Cœur applicatif, Services, Modèles & Routage
│   ├── api_constants.dart                      # Configuration des endpoints REST et URL du backend
│   ├── models/                                 # Entités de données typées
│   │   ├── analysis_model.dart                 # Modèle d'analyse juridique et auteur
│   │   ├── bookmark_item.dart                  # Modèle d'élément enregistré dans "Ma Box" (6 types)
│   │   ├── legal_models.dart                   # LegalDocument, DocumentNode, LegalArticle
│   │   ├── lexicon_model.dart                  # LexiconTerm (terme, définition, synonymes)
│   │   ├── magazine_model.dart                 # Magazine (numéro, couverture, date, URL PDF)
│   │   ├── resource_model.dart                 # Ressource documentaire générique
│   │   └── tool_model.dart                     # Outils pratiques, simulateurs et contrats types
│   ├── router/
│   │   └── app_router.dart                     # Configuration GoRouter, routes déclaratives et wrappers
│   ├── services/                               # Services d'infrastructure & APIs
│   │   ├── analysis_service.dart               # Service REST pour les analyses juridiques
│   │   ├── analytics_service.dart              # Télémétrie d'usage et suivi des consultations
│   │   ├── api_client.dart                     # Wrapper HTTP centralisé avec token Bearer et timeouts
│   │   ├── expert_service.dart                 # Service REST pour les experts
│   │   ├── legal_resource_service.dart         # Service REST pour les codes et décrets
│   │   ├── lexicon_service.dart                # Service REST pour le lexique
│   │   ├── offline_service.dart                # Moteur SQLite local avec FTS5 pour lecture hors-ligne
│   │   ├── payment_service.dart                # Interfaces PaymentGateway et MockPaymentService
│   │   ├── pdf_service.dart                    # Générateur de PDF certifiés A4 avec en-têtes officiels
│   │   ├── push_notification_service.dart      # Configuration Firebase Cloud Messaging (FCM)
│   │   ├── tool_api_service.dart               # Service REST pour les outils et simulateurs
│   │   └── user_preferences_service.dart       # Préférences (mode sombre, taille police, historique)
│   ├── theme/
│   │   ├── app_design_system.dart              # Spacing, Radii, Shadows, Durations, TouchTargets
│   │   └── app_theme.dart                      # Thèmes ThemeData clair et sombre
│   └── utils/
│       └── strapi_blocks_converter.dart        # Parseur de blocs riches Strapi v4/v5 vers texte brut/HTML
└── presentation/                               # Interface Utilisateur (Vues & Composants)
    ├── app.dart                                # Orchestrateur principal (Splash -> Onboarding -> Auth -> MainTab)
    ├── components/                             # Composants atomiques et moléculaires
    │   ├── bookmark_button.dart                # Bouton d'action signet avec micro-animation
    │   ├── legal_document_card.dart            # Carte de document avec badge, statut et compteur
    │   ├── offline_download_button.dart        # Bouton de téléchargement hors-ligne avec état de cache
    │   ├── payment_method_selector.dart        # Sélecteur de moyen de paiement (Orange, MTN, Wave, Carte)
    │   ├── payment_success_dialog.dart         # Modale de confirmation de succès de paiement
    │   ├── premium_paywall.dart                # Composant de verrouillage paywall avec appel à l'action
    │   ├── privacy_consent_banner.dart         # Bandeau de consentement cookies et RGPD/APDP CI
    │   ├── reader_settings_sheet.dart          # Feuille modale de réglages du lecteur (police, thème, taille)
    │   ├── skeletons.dart                      # Squelettes de chargement shimmer
    │   ├── socialeg_logo.dart                  # Logo vectoriel officiel de Socialeg
    │   └── ui_states.dart                      # Écrans d'état vides (Empty), erreurs et rechargement
    └── screens/                                # Écrans complets de l'application
        ├── splash_screen.dart                  # Écran de démarrage avec logo et initialisation
        ├── onboarding_screen.dart              # Parcours d'accueil en 3 étapes avec carrousel explicatif
        ├── auth_screen.dart                    # Écran d'authentification à 4 vues (Login, Register, Forgot, Reset)
        ├── main_tab_screen.dart                # Navigation principale avec barre d'onglets (5 onglets + tiroirs)
        ├── box_screen.dart                     # Écran de "Ma Box" avec filtrage par 6 catégories
        ├── notifications_screen.dart           # Écran complet d'historique des notifications
        ├── tabs/                               # 5 Onglets majeurs de l'application
        │   ├── home_tab.dart                   # Hub d'accueil, ticker d'actualités et raccourcis
        │   ├── news_tab.dart                   # Fil d'actualité juridique avec carte "À la une"
        │   ├── legal_resources_tab.dart        # Exploration des domaines juridiques (Travail, Prévoyance)
        │   ├── analyses_tab.dart               # Revues, doctrine et décryptages juridiques
        │   ├── tools_tab.dart                  # Fiches d'experts, contrats types et simulateurs
        │   ├── services_tab.dart               # Annuaire des services et mise en relation
        │   └── settings_tab.dart               # Paramètres du compte, abonnement et préférences
        ├── legal/                              # Modules de lecture juridique
        │   ├── legal_domain_screen.dart        # Liste des textes d'un domaine avec filtres par type
        │   ├── interactive_document_reader_screen.dart # Lecteur bipanneau avec sommaire interactif
        │   ├── legal_document_reader_screen.dart       # Lecteur standard
        │   └── deep_link_reader_wrapper.dart   # Résolveur de lien profond vers un article spécifique
        ├── readers/                            # Vues de lecture spécialisées
        │   ├── article_reader.dart             # Lecteur d'article unitaire
        │   ├── immersive_reader.dart           # Mode lecture plein écran sans distraction
        │   └── legal_reader_screen.dart        # Lecteur plein texte
        ├── tools/                              # Outils et calculateurs
        │   ├── tools_category_screen.dart      # Navigation par catégorie d'outils
        │   └── tool_detail_screen.dart         # Fiche détaillée d'un outil avec téléchargement
        ├── analyses/                           # Doctrine
        │   └── analysis_reader_screen.dart     # Lecteur complet d'analyse juridique avec auteur
        ├── details/                            # Écrans de détails
        │   ├── news_detail_screen.dart         # Lecture d'une actualité avec image et date
        │   ├── resource_detail_screen.dart     # Détail d'une ressource documentaire
        │   └── category_detail_screen.dart     # Contenu groupé par catégorie
        ├── drawers/                            # Panneaux coulissants latéraux
        │   ├── box_drawer.dart                 # Tiroir rapide de "Ma Box"
        │   └── notifications_drawer.dart       # Tiroir rapide des notifications non lues
        ├── premium/                            # Tunnel de souscription
        │   ├── subscription_screen.dart        # Écran des 3 plans d'abonnement (Starter, Pro, Business)
        │   ├── premium_subscription_modal.dart # Modale d'abonnement express lors d'un blocage
        │   └── subscription_manager_modal.dart # Gestionnaire de l'abonnement en cours
        ├── search/                             # Recherche
        │   └── global_search_screen.dart       # Recherche globale en direct sur 5 entités
        ├── lexicon/                            # Lexique
        │   └── lexicon_screen.dart             # Dictionnaire des termes juridiques ivoiriens
        └── settings/                           # Écrans de sous-paramètres
            ├── profile_edit_screen.dart        # Modification profil avec distinction 4 types de profils
            ├── security_settings_screen.dart   # Modification mot de passe & paramètres 2FA
            ├── subscription_settings_screen.dart # Factures, renouvellement et plan
            ├── payment_settings_screen.dart    # Cartes enregistrées et historique CinetPay/Stripe
            ├── notification_settings_screen.dart# Préférences de push par catégorie
            ├── theme_settings_screen.dart      # Choix Thème Système / Clair / Sombre
            ├── language_settings_screen.dart   # Choix de la langue (Français par défaut)
            ├── cookie_settings_screen.dart     # Gestion des traceurs et cookies
            ├── contact_form_screen.dart        # Formulaire de contact avec le support
            ├── help_center_screen.dart         # FAQ juridique et technique
            ├── about_settings_screen.dart      # À propos de Socialeg CI, version, mentions
            └── legal_info_screen.dart          # Conditions Générales d'Utilisation et de Vente
```

---

### 3. Métriques Globales du Projet Mobile

- **Nombre total de fichiers Dart :** 66 fichiers
- **Nombre total d'écrans (`screens/`) :** 34 écrans distincts
- **Nombre de composants réutilisables (`components/` & `widgets/`) :** 15 composants
- **Nombre de gestionnaires d'état (`contexts/`) :** 14 providers
- **Nombre de services métier (`services/`) :** 12 services
- **Nombre de modèles typés (`models/`) :** 7 modèles complets
- **Lignes de code Dart estimées :** ~16 500 lignes
