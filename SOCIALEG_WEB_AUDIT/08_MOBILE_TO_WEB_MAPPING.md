# 08 — Cartographie Complète Socialeg Mobile vers Socialeg Web

Ce document établit la correspondance exhaustive, écran par écran et fonctionnalité par fonctionnalité, entre l'application native **Socialeg Mobile** et sa future implémentation **Socialeg Web**, en précisant les adaptations techniques et ergonomiques indispensables.

---

## 1. Matrice Générale de Correspondance Écrans & Composants

| # | Composant / Écran Socialeg Mobile | Route & Équivalent Socialeg Web | Comportement Web & Adaptations Techniques | Statut Audit |
| :-: | :--- | :--- | :--- | :---: |
| 1 | `splash_screen.dart` | `/` (Root Auth Gate) | Vérification instantanée du JWT en cookie/localStorage. Redirection immédiate vers `/dashboard` ou `/auth` sans délai d'attente artificiel de 2s. | Validé |
| 2 | `onboarding_screen.dart` | `/onboarding` (ou modal première connexion) | Carrousel immersif avec navigation au clavier (flèches gauche/droite) et transitions CSS 3D. Skipable en 1 clic. | Validé |
| 3 | `auth_screen.dart` | `/auth` (ou `/login` & `/register`) | Formulaire tabulé Connexion / Inscription. Champs adaptés à la saisie clavier (tabindex, autofocus, soumission par Entrée). Sélecteur de rôle professionnel (Particulier, Étudiant, Avocat, Entreprise). | Validé |
| 4 | `main_tab_screen.dart` | `MobbinLayout.jsx` | Layout applicatif global de type IDE avec `ActivityBar` (56px) à gauche, `LeftSidebar` (240px) escamotable, barre de recherche d'en-tête, et `ShortcutsModal` (`?`). | Validé |
| 5 | `home_tab.dart` | `/dashboard` | Vue d'ensemble avec statistiques personnalisées, accès rapide aux codes phares, fil d'actualités récentes et lanceurs de simulateurs. | Validé |
| 6 | `news_tab.dart` | `/news` | Catalogue d'actualités avec grille responsive (1 col mobile, 2 cols tablette, 3 cols desktop), filtres par catégories et barre de recherche dédiée. | Validé |
| 7 | `news_detail_screen.dart` | `/news/[id]` | Vue article longue lecture (typographie optimisée 720px centrée), table des matières sticky latérale, bouton d'impression et partage. | Validé |
| 8 | `legal_resources_tab.dart` | `/legal` | Mega-index juridique 4 colonnes (Droit du Travail, Prévoyance Sociale, Santé & Sécurité, Procédure), avec compteurs d'articles en direct. | Validé |
| 9 | `legal_domain_screen.dart` | `/legal/[domain]` | Vue d'exploration d'un domaine avec liste hiérarchique des textes applicables (Lois, Décrets, Arrêtés). | Validé |
| 10 | `legal_document_reader_screen.dart` / `interactive_document_reader_screen.dart` | `/legal/[domain]/[docId]` | **Workspace 3 Panneaux** : Arborescence complète à gauche, Texte intégral avec scroll virtuel au centre, Volet d'outils et métadonnées à droite (export, partage, favoris). | Validé |
| 11 | `deep_link_reader_wrapper.dart` | `/legal/article/[articleId]` | Permalien avec ancre HTML `#article-X` provoquant un défilement automatique fluide et une surbrillance visuelle temporaire de l'article ciblé. | Validé |
| 12 | `tools_tab.dart` | `/tools` | Grille d'outils RH interactifs avec badges de popularité et tags de domaine (Licenciement, Préavis, Congés, Heures sup, SMIG). | Validé |
| 13 | `tools_category_screen.dart` | `/tools/category/[cat]` | Filtrage par sous-domaine avec breadcrumb de navigation. | Validé |
| 14 | `tool_detail_screen.dart` | `/tools/[toolId]` | **Split-Screen Workbench** : Formulaire à gauche, calculatrice en temps réel et aperçu des indemnités à droite, export PDF instantané. | Validé |
| 15 | `analyses_tab.dart` | `/analyses` | Bibliothèque d'analyses juridiques avec filtres par auteur/expert et badge PRO sur les contenus sous licence. | Validé |
| 16 | `analysis_reader_screen.dart` | `/analyses/[id]` | Lecteur d'analyse avec citations juridiques cliquables ouvrant l'article de loi cité dans un popover sans quitter la page. | Validé |
| 17 | `services_tab.dart` | `/services` | Annuaire et prise de rendez-vous avec experts et avocats partenaires certifiés Socialeg. | Validé |
| 18 | `settings_tab.dart` | `/settings` | Centre de contrôle unifié avec navigation par onglets (Profil, Sécurité, Abonnement, Affichage, Cookies, Support). | Validé |
| 19 | `profile_edit_screen.dart` | `/settings/profile` | Formulaire d'édition avec glisser-déposer d'avatar (drag & drop d'images) et validation des données professionnelles. | Validé |
| 20 | `security_settings_screen.dart` | `/settings/security` | Changement de mot de passe avec indicateur de force visuelle, gestion des sessions et révocation de tokens. | Validé |
| 21 | `subscription_settings_screen.dart` | `/settings/subscription` | Tableau récapitulatif de l'abonnement actif, date d'échéance, historique des transactions et téléchargement de factures. | Validé |
| 22 | `subscription_screen.dart` / `premium_subscription_modal.dart` | `/pricing` & `ProPaywallModal.jsx` | Modale ou page tarifaire avec bascule Mensuel / Annuel, comparatif visuel, et passerelles CinetPay (Mobile Money ivoirien) / Stripe (CB). | Validé |
| 23 | `subscription_manager_modal.dart` | `/settings/subscription/manage` | Modale de gestion du renouvellement ou de résiliation assistée. | Validé |
| 24 | `global_search_screen.dart` | `⌘K Spotlight Palette` & `/search` | Recherche universelle ultra-rapide déclenchée par raccourci clavier `⌘K` avec filtres combinés et surlignage des occurrences. | Validé |
| 25 | `lexicon_screen.dart` | `/lexicon` | Dictionnaire des termes juridiques avec barre alphabétique sticky (A-Z) et filtrage instantané. | Validé |
| 26 | `box_screen.dart` / `box_drawer.dart` | `/workspace/box` & Slide-Over Panel | Gestionnaire d'articles favoris, fiches de calcul enregistrées et notes de doctrine. | Validé |
| 27 | `notifications_screen.dart` / `notifications_drawer.dart` | `/notifications` & Dropdown Header | Centre de notifications avec statut lu/non lu et filtres par gravité (Législation, Alertes, Abonnements). | Validé |
| 28 | `help_center_screen.dart` | `/help` | Centre d'aide avec accordéons FAQ interactifs et recherche d'articles d'assistance. | Validé |
| 29 | `contact_form_screen.dart` | `/contact` | Formulaire de support avec sélection de motif, saisie de message et attachement de fichiers justificatifs. | Validé |
| 30 | `legal_info_screen.dart` | `/legal-notice` | Page institutionnelle des mentions légales, politique de confidentialité et conditions générales. | Validé |
| 31 | `cookie_settings_screen.dart` | `/settings/cookies` & `PrivacyConsentBanner` | Panneau de gestion des consentements (cookies analytiques, préférences fonctionnelles). | Validé |
| 32 | `language_settings_screen.dart` | `/settings/language` | Sélecteur de langue d'interface. | Validé |
| 33 | `theme_settings_screen.dart` | `/settings/appearance` | Basculeur Thème Sombre (Mobbin Obsidian) / Thème Clair institutionnel / Préférence Système. | Validé |
| 34 | `admin_dashboard_screen.dart` | `/admin` | Dashboard d'administration avec indicateurs d'audience, abonnements actifs et statut système. | Validé |
| 35 | `admin_news_list_screen.dart` | `/admin/news` | Table de données administrative avec pagination, tri, recherche et statuts de publication (Brouillon, Publié, Archivé). | Validé |
| 36 | `admin_news_editor_screen.dart` | `/admin/news/editor` | Éditeur de contenu Markdown enrichi avec prévisualisation en temps réel côte à côte et téléversement d'image héro. | Validé |

---

## 2. Adaptations Techniques Fondamentales (Mobile vers Web)

1. **Moteur Hors-Ligne & Indexation FTS** :
   - *Mobile* : `sqflite` natif avec table virtuelle SQLite `articles_fts` (syntaxe FTS5).
   - *Web* : **IndexedDB** via `Dexie.js` pour le stockage structuré de la base de données juridique, couplé à un moteur d'indexation plein-texte en mémoire client (`FlexSearch.js`) assurant des temps de réponse < 10ms sans bloquer le thread UI.
2. **Stockage Sécurisé des Identifiants** :
   - *Mobile* : `FlutterSecureStorage` (iOS Keychain / Android Keystore).
   - *Web* : Cookies `HttpOnly; Secure; SameSite=Strict` pour les tokens d'authentification critiques, avec fallback `localStorage` chiffré si architecture API découplée sans domaine partagé.
3. **Passerelles de Paiement en Côte d'Ivoire** :
   - *Mobile* : SDK natif `cinetpay: ^1.2.2` avec popup in-app et `flutter_stripe: ^11.4.0` (PaymentSheet native).
   - *Web* :
     - **CinetPay Web Seamless SDK** (`https://cdn.cinetpay.com/seamless/main.js`) avec modale de paiement intégrée supportant Orange Money, MTN MoMo, Wave et Moov.
     - **Stripe Elements** (`@stripe/react-stripe-js`) pour la saisie sécurisée des cartes bancaires sans redirection externe.
4. **Génération & Exportation de Documents PDF** :
   - *Mobile* : Package `pdf: ^3.11.1` et `printing: ^5.13.2` générant des flux d'octets binaires envoyés au spooler d'impression natif du smartphone.
   - *Web* : `@react-pdf/renderer` ou `jsPDF` avec rendu SVG/Canvas haute définition permettant la prévisualisation dans le navigateur et le téléchargement direct du fichier `.pdf` sans dépendance système.
5. **Gestion du Défilement & Virtualisation** :
   - *Mobile* : `ListView.builder` de Flutter avec recyclage d'éléments.
   - *Web* : `@tanstack/react-virtual` sur les composants de lecture volumineux (ex: Codes complets de plus de 500 articles) pour éviter l'engorgement du DOM.

