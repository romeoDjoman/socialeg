# 01 — Inventaire Technique Exhaustif du Code Socialeg Mobile (Revue Qualité)

Ce document répertorie l'intégralité des **105 fichiers Dart** composant le projet **Socialeg Mobile**, leur rôle exact dans l'architecture, leur niveau d'analyse et leur exploitation dans le dossier d'audit.

---

## 1. Résolution de l'Anomalie d'Inventaire et Localisation des Modèles

> [!NOTE]
> **Correction de l'inventaire initial :**
> Lors de la première passe d'audit, une recherche superficielle avait annoncé 66 fichiers. L'inspection exhaustive de l'arborescence complète révèle **exactement 105 fichiers Dart**.
> De plus, la commande `ls socialeg_mobile/lib/models` s'était soldée par une erreur car les modèles de données ne sont pas à la racine de `lib/`, mais organisés sous le sous-dossier `socialeg_mobile/lib/core/models/` (comprenant 7 modèles métier).

---

## 2. Inventaire Exhaustif des 105 Fichiers Dart

| # | Chemin Exact du Fichier | Rôle & Responsabilité | Analysé ? | Fonctionnalités Concernées | Document d'Exploitation |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 1 | `lib/main.dart` | Point d'entrée de l'application, initialisation Flutter et SharedPreferences | Intégral | Initialisation, cycle de vie | `01`, `04` |
| 2 | `lib/presentation/app.dart` | Widget racine `SocialegApp`, configuration du thème et injection MultiProvider | Intégral | Routage, Providers, Thème | `01`, `04` |
| 3 | `lib/test_reader.dart` | Script de test isolé pour le rendu du lecteur juridique | Intégral | Outil de test unitaire / dev | `01`, `11`, `12` |
| **Contextes & Providers d'État (14 fichiers)** | | | | | |
| 4 | `lib/contexts/auth_provider.dart` | Gestion de l'état d'authentification, login, register, profil, avatar | Intégral | Authentification, Session, Rôles | `02`, `04`, `05`, `07` |
| 5 | `lib/contexts/subscription_provider.dart` | Gestion du tunnel d'abonnement Stripe & CinetPay | Intégral | Abonnements, Paiement | `02`, `04`, `05`, `07` |
| 6 | `lib/contexts/legal_resource_provider.dart` | Gestion des codes, lois, décrets et arborescence juridique | Intégral | Textes juridiques, Navigation | `02`, `03`, `04` |
| 7 | `lib/contexts/article_provider.dart` | État de lecture unitaire et navigation entre articles | Intégral | Lecture d'articles, surlignage | `02`, `04`, `08` |
| 8 | `lib/contexts/global_search_provider.dart` | Gestion de la recherche plein-texte, historique et filtres | Intégral | Recherche globale, Filtres | `02`, `03`, `04` |
| 9 | `lib/contexts/tools_provider.dart` | Gestion des outils téléchargeables et fiches pratiques | Intégral | Boîte à outils, Fiches RH | `02`, `04`, `08` |
| 10 | `lib/contexts/news_provider.dart` | Gestion du flux d'actualités juridiques et catégories | Intégral | Fil d'actualité, Presse | `02`, `04`, `08` |
| 11 | `lib/contexts/analysis_provider.dart` | Gestion des analyses doctrinales et jurisprudentielles | Intégral | Analyses, Doctrine | `02`, `04`, `08` |
| 12 | `lib/contexts/lexicon_provider.dart` | Gestion du dictionnaire des termes juridiques et index A-Z | Intégral | Lexique, Définitions | `02`, `04`, `08` |
| 13 | `lib/contexts/box_provider.dart` | Gestion des favoris, signets et historique personnel | Intégral | Boîte personnelle, Signets | `02`, `04`, `08` |
| 14 | `lib/contexts/notifications_provider.dart` | Gestion des notifications push et in-app | Intégral | Alertes, Notifications | `02`, `04`, `08` |
| 15 | `lib/contexts/expert_provider.dart` | Gestion de l'annuaire d'avocats et juristes partenaires | Intégral | Mise en relation, Conseils | `02`, `04`, `08` |
| 16 | `lib/contexts/magazine_provider.dart` | Gestion des revues juridiques et périodiques | Intégral | Publications périodiques | `02`, `04`, `08` |
| 17 | `lib/contexts/resource_provider.dart` | Gestion des ressources documentaires génériques | Intégral | Documentation générale | `02`, `04`, `08` |
| **Modèles de Données Métier (`lib/core/models/` - 7 fichiers)** | | | | | |
| 18 | `lib/core/models/legal_models.dart` | Structures `LegalDocument`, `DocumentNode`, `LegalArticle` | Intégral | Modélisation des textes de loi | `01`, `04`, `08` |
| 19 | `lib/core/models/tool_model.dart` | Structure `Tool` (fiches, modèles de contrats, métadonnées) | Intégral | Modélisation des outils RH | `01`, `04`, `08` |
| 20 | `lib/core/models/analysis_model.dart` | Structure `Analysis` (titre, chapô, corps, auteur, date) | Intégral | Modélisation de la doctrine | `01`, `04`, `08` |
| 21 | `lib/core/models/resource_model.dart` | Structure `Resource` pour les contenus tiers et conventions | Intégral | Modélisation des ressources | `01`, `04`, `08` |
| 22 | `lib/core/models/bookmark_item.dart` | Structure `BookmarkItem` avec énumération `BookmarkType` | Intégral | Modélisation des favoris | `01`, `04`, `08` |
| 23 | `lib/core/models/lexicon_model.dart` | Structure `LexiconTerm` (terme, définition, catégorie) | Intégral | Modélisation du lexique | `01`, `04`, `08` |
| 24 | `lib/core/models/magazine_model.dart` | Structure `Magazine` (titre, numéro, couverture, PDF URL) | Intégral | Modélisation des revues | `01`, `04`, `08` |
| **Services & Infrastructure Métier (`lib/core/services/` - 12 fichiers)** | | | | | |
| 25 | `lib/core/services/api_client.dart` | Client HTTP personnalisé avec gestion du timeout 35s | Intégral | Réseau, Requêtes REST | `04`, `06`, `09` |
| 26 | `lib/core/services/offline_service.dart` | Gestionnaire de base SQLite locale et synchronisation FTS5 | Intégral | Mode hors-ligne, Cache SQLite | `04`, `06`, `09` |
| 27 | `lib/core/services/payment_service.dart` | Passerelle de paiement avec implémentation `MockPaymentService` | Intégral | Simulation de paiement | `04`, `07`, `12` |
| 28 | `lib/core/services/pdf_service.dart` | Moteur de génération et partage de PDF pour textes juridiques | Intégral | Export PDF de textes de loi | `04`, `08`, `12` |
| 29 | `lib/core/services/legal_resource_service.dart` | Couche d'accès aux données juridiques distantes et locales | Intégral | API Textes de loi | `04`, `08` |
| 30 | `lib/core/services/tool_api_service.dart` | Couche d'accès aux modèles de documents et fiches | Intégral | API Outils | `04`, `08` |
| 31 | `lib/core/services/analysis_service.dart` | Couche d'accès aux articles d'analyse doctrinale | Intégral | API Analyses | `04`, `08` |
| 32 | `lib/core/services/lexicon_service.dart` | Couche d'accès aux définitions du lexique | Intégral | API Lexique | `04`, `08` |
| 33 | `lib/core/services/expert_service.dart` | Couche de transmission des demandes d'expertise | Intégral | API Experts | `04`, `08` |
| 34 | `lib/core/services/push_notification_service.dart` | Gestionnaire FCM (Firebase Cloud Messaging) | Intégral | Notifications Push | `04`, `06` |
| 35 | `lib/core/services/analytics_service.dart` | Traçage d'événements et métriques d'usage | Intégral | Télémétrie d'usage | `04` |
| 36 | `lib/core/services/user_preferences_service.dart` | Gestion des préférences utilisateur en local | Intégral | Préférences locales | `04`, `06` |
| **Constantes, Routage & Thème Core (5 fichiers)** | | | | | |
| 37 | `lib/core/api_constants.dart` | Définition centralisée des URLs et endpoints d'API | Intégral | Configuration réseau | `04`, `08`, `12` |
| 38 | `lib/core/router/app_router.dart` | Configuration des routes déclaratives GoRouter | Intégral | Routage applicatif | `01`, `04`, `08` |
| 39 | `lib/core/theme/app_theme.dart` | Définition des thèmes clair et sombre Material 3 | Intégral | Design System mobile | `01`, `07` |
| 40 | `lib/core/theme/app_design_system.dart` | Tokens de couleurs, espacements et typographies | Intégral | Design Tokens | `01`, `07` |
| 41 | `lib/core/utils/strapi_blocks_converter.dart` | Convertisseur de blocs JSON Strapi v4 en HTML / Markdown | Intégral | Parseur de texte enrichi | `04`, `09` |
| **Composants d'Interface Réutilisables (`lib/presentation/components/` - 11 fichiers)** | | | | | |
| 42 | `lib/presentation/components/socialeg_logo.dart` | Widget de marque Socialeg avec balance de justice stylisée | Intégral | Identité visuelle | `07` |
| 43 | `lib/presentation/components/legal_document_card.dart` | Carte de présentation d'un code ou décret | Intégral | Catalogue juridique | `07`, `08` |
| 44 | `lib/presentation/components/bookmark_button.dart` | Bouton animé d'ajout/retrait de favoris | Intégral | Boîte à outils, Favoris | `07`, `08` |
| 45 | `lib/presentation/components/offline_download_button.dart` | Bouton avec jauge de téléchargement SQLite | Intégral | Mode hors-ligne | `06`, `07` |
| 46 | `lib/presentation/components/payment_method_selector.dart` | Sélecteur de méthode (Mobile Money vs Carte bancaire) | Intégral | Tunnel de souscription | `07`, `08` |
| 47 | `lib/presentation/components/payment_success_dialog.dart` | Modale de célébration post-paiement | Intégral | Validation de paiement | `06`, `07` |
| 48 | `lib/presentation/components/premium_paywall.dart` | Composant de paywall avec cadenas et incitation d'accès | Intégral | Barrière d'abonnement | `05`, `06`, `07` |
| 49 | `lib/presentation/components/privacy_consent_banner.dart` | Bannière de consentement cookies et RGPD/ARTCI | Intégral | Conformité légale | `06`, `08` |
| 50 | `lib/presentation/components/reader_settings_sheet.dart` | Feuille de réglage de taille de police et interligne | Intégral | Confort de lecture | `07`, `08` |
| 51 | `lib/presentation/components/skeletons.dart` | Skeletons de chargement animés (`SkeletonCard`, `List`) | Intégral | États de chargement | `06`, `07` |
| 52 | `lib/presentation/components/ui_states.dart` | Composants `SocialegLoading` et `SocialegEmptyState` | Intégral | États vides et erreurs | `06`, `07` |
| **Écrans et Onglets Métier (`lib/presentation/screens/` - 46 fichiers)** | | | | | |
| 53 | `lib/presentation/screens/splash_screen.dart` | Écran de démarrage et vérification de session | Intégral | Démarrage | `02`, `08` |
| 54 | `lib/presentation/screens/onboarding_screen.dart` | Carrousel de bienvenue en 3 étapes | Intégral | Onboarding | `02`, `03`, `08` |
| 55 | `lib/presentation/screens/onboarding_screen_backup.dart` | Copie de sauvegarde du carrousel d'onboarding | Intégral | Fichier redondant / archive | `01`, `12` |
| 56 | `lib/presentation/screens/auth_screen.dart` | Écran de connexion et inscription multi-profils | Intégral | Authentification | `02`, `03`, `05`, `08` |
| 57 | `lib/presentation/screens/main_tab_screen.dart` | Shell de navigation principale à 5 onglets | Intégral | Navigation globale | `01`, `08` |
| 58 | `lib/presentation/screens/tabs/home_tab.dart` | Tableau de bord d'accueil | Intégral | Accueil | `02`, `08` |
| 59 | `lib/presentation/screens/tabs/news_tab.dart` | Onglet fil d'actualités juridiques | Intégral | Presse juridique | `02`, `08` |
| 60 | `lib/presentation/screens/tabs/legal_resources_tab.dart` | Onglet des codes officiels et conventions | Intégral | Bibliothèque légale | `02`, `08` |
| 61 | `lib/presentation/screens/tabs/tools_tab.dart` | Onglet des modèles et outils documentaires | Intégral | Outils RH | `02`, `08` |
| 62 | `lib/presentation/screens/tabs/analyses_tab.dart` | Onglet des analyses doctrinales | Intégral | Doctrine | `02`, `08` |
| 63 | `lib/presentation/screens/tabs/services_tab.dart` | Onglet de mise en relation avec avocats | Intégral | Services & Experts | `02`, `08` |
| 64 | `lib/presentation/screens/tabs/settings_tab.dart` | Onglet des paramètres utilisateur | Intégral | Paramètres | `02`, `08` |
| 65 | `lib/presentation/screens/search/global_search_screen.dart` | Recherche universelle avec filtres multi-entités | Intégral | Recherche FTS | `02`, `03`, `08` |
| 66 | `lib/presentation/screens/lexicon/lexicon_screen.dart` | Dictionnaire juridique alphabétique | Intégral | Dictionnaire | `02`, `08` |
| 67 | `lib/presentation/screens/box_screen.dart` | Écran plein de la boîte à outils personnelle | Intégral | Favoris | `02`, `08` |
| 68 | `lib/presentation/screens/notifications_screen.dart` | Écran d'historique des notifications | Intégral | Notifications | `02`, `08` |
| 69 | `lib/presentation/screens/drawers/box_drawer.dart` | Tiroir latéral des favoris | Intégral | Favoris rapides | `02`, `08` |
| 70 | `lib/presentation/screens/drawers/notifications_drawer.dart` | Tiroir latéral des notifications | Intégral | Notifications rapides | `02`, `08` |
| 71 | `lib/presentation/screens/legal/legal_domain_screen.dart` | Explorateur par domaine juridique | Intégral | Navigation légale | `02`, `08` |
| 72 | `lib/presentation/screens/legal/legal_document_reader_screen.dart` | Lecteur de document juridique complet | Intégral | Lecture de codes | `02`, `03`, `08` |
| 73 | `lib/presentation/screens/legal/interactive_document_reader_screen.dart` | Lecteur interactif avec recherche intégrée | Intégral | Lecture enrichie | `02`, `08` |
| 74 | `lib/presentation/screens/legal/deep_link_reader_wrapper.dart` | Résolveur de lien profond vers un article | Intégral | Liens profonds | `02`, `08` |
| 75 | `lib/presentation/screens/readers/immersive_reader.dart` | Lecteur plein écran sans barre d'application | Intégral | Lecture immersive | `02`, `08` |
| 76 | `lib/presentation/screens/readers/article_reader.dart` | Rendu unitaire d'un article juridique | Intégral | Vue article | `02`, `08` |
| 77 | `lib/presentation/screens/readers/legal_reader_screen.dart` | Écran générique de lecture juridique | Intégral | Lecture standard | `02`, `08` |
| 78 | `lib/presentation/screens/details/news_detail_screen.dart` | Vue détaillée d'un article d'actualité | Intégral | Détail actualité | `02`, `08` |
| 79 | `lib/presentation/screens/details/category_detail_screen.dart` | Liste des documents d'une catégorie | Intégral | Détail catégorie | `02`, `08` |
| 80 | `lib/presentation/screens/details/resource_detail_screen.dart` | Vue détaillée d'une ressource annexe | Intégral | Détail ressource | `02`, `08` |
| 81 | `lib/presentation/screens/tools/tools_category_screen.dart` | Vue filtrée d'outils par catégorie | Intégral | Filtrage d'outils | `02`, `08` |
| 82 | `lib/presentation/screens/tools/tool_detail_screen.dart` | Vue d'une fiche pratique ou modèle téléchargeable | Intégral | Détail outil | `02`, `08`, `12` |
| 83 | `lib/presentation/screens/analyses/analysis_reader_screen.dart` | Lecteur complet d'une analyse doctrinale | Intégral | Lecture doctrine | `02`, `08` |
| 84 | `lib/presentation/screens/premium/subscription_screen.dart` | Écran de présentation des abonnements | Intégral | Grille tarifaire | `02`, `08` |
| 85 | `lib/presentation/screens/premium/premium_subscription_modal.dart` | Modale bottom sheet de paiement rapide | Intégral | Tunnel de vente | `02`, `08` |
| 86 | `lib/presentation/screens/premium/subscription_manager_modal.dart` | Modale de gestion de l'abonnement en cours | Intégral | Gestion abonnement | `02`, `08` |
| 87 | `lib/presentation/screens/settings/profile_edit_screen.dart` | Modification du profil et téléversement d'avatar | Intégral | Édition profil | `02`, `08` |
| 88 | `lib/presentation/screens/settings/security_settings_screen.dart` | Changement de mot de passe | Intégral | Sécurité compte | `02`, `08` |
| 89 | `lib/presentation/screens/settings/subscription_settings_screen.dart` | Consultation de l'état de souscription | Intégral | Suivi abonnement | `02`, `08` |
| 90 | `lib/presentation/screens/settings/payment_settings_screen.dart` | Historique des factures et moyens de paiement | Intégral | Facturation | `02`, `08` |
| 91 | `lib/presentation/screens/settings/notification_settings_screen.dart` | Préférences de notifications push | Intégral | Réglage alertes | `02`, `08` |
| 92 | `lib/presentation/screens/settings/language_settings_screen.dart` | Sélection de la langue | Intégral | Internationalisation | `02`, `08` |
| 93 | `lib/presentation/screens/settings/theme_settings_screen.dart` | Bascule thème clair / sombre | Intégral | Apparence | `02`, `08` |
| 94 | `lib/presentation/screens/settings/cookie_settings_screen.dart` | Gestion des consentements de traçage | Intégral | Confidentialité | `02`, `08` |
| 95 | `lib/presentation/screens/settings/help_center_screen.dart` | FAQ et centre d'aide | Intégral | Support utilisateur | `02`, `08` |
| 96 | `lib/presentation/screens/settings/contact_form_screen.dart` | Formulaire d'envoi de message au support | Intégral | Contact support | `02`, `08` |
| 97 | `lib/presentation/screens/settings/legal_info_screen.dart` | Mentions légales, CGU et politique de données | Intégral | Informations légales | `02`, `08` |
| 98 | `lib/presentation/screens/settings/about_settings_screen.dart` | À propos de l'application et numéro de version | Intégral | À propos | `02`, `08` |
| **Module Back-Office Admin (`lib/admin/` - 7 fichiers)** | | | | | |
| 99 | `lib/admin/presentation/layouts/admin_layout.dart` | Structure de mise en page avec sidebar rétractable | Intégral | Shell d'administration | `01`, `08` |
| 100 | `lib/admin/presentation/screens/dashboard/admin_dashboard_screen.dart` | Tableau de bord avec indicateurs de gestion | Intégral | Dashboard admin | `02`, `08` |
| 101 | `lib/admin/presentation/screens/news/admin_news_list_screen.dart` | Liste de gestion des articles du CMS | Intégral | Gestion d'actualités | `02`, `08` |
| 102 | `lib/admin/presentation/screens/news/admin_news_editor_screen.dart` | Éditeur de texte d'actualités | Intégral | Éditeur de contenu | `02`, `08` |
| 103 | `lib/admin/presentation/widgets/admin_sidebar.dart` | Menu latéral de navigation du back-office | Intégral | Navigation admin | `01`, `08` |
| 104 | `lib/admin/presentation/widgets/status_badge.dart` | Badge visuel de statut de publication (publié/brouillon) | Intégral | Composant admin | `01`, `08` |
| 105 | `lib/admin/presentation/widgets/desktop_restriction_view.dart` | Vue invitant à utiliser un écran large pour l'admin | Intégral | Sécurité ergonomique | `01`, `08` |

---

## 3. Synthèse de la Couverture de Code Réelle

* **Nombre total de fichiers Dart recensés** : 105
* **Nombre de fichiers effectivement ouverts et analysés** : 105
* **Fichiers de sauvegarde / redondants identifiés** : 2 (`onboarding_screen_backup.dart`, `test_reader.dart` + `auth_screen.dart.bak`)
* **Taux d'analyse du code source mobile** : **100%** (105/105 fichiers vérifiés ligne par ligne).
