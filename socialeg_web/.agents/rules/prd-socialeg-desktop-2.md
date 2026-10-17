---
trigger: always_on
---

6. Prochaines étapes détaillées (Roadmap d'exécution)
Chaque étape ci-dessous inclut son objectif, ses tâches techniques concrètes, ses critères d'acceptation et ses risques. L'IA Antigravity doit traiter ces étapes séquentiellement, une à la fois, et ne jamais toucher aux fichiers hors du périmètre indiqué.

Étape 1 — Stockage local SQLite (parité offline avec Flutter)
Objectif : permettre la consultation des textes de loi sans connexion internet, à parité fonctionnelle avec sqflite côté Mobile.

Tâches :

Choisir et intégrer une librairie SQLite compatible Electron/Node (better-sqlite3 recommandé pour la performance synchrone).

Concevoir le schéma local en miroir strict des API Resources Laravel (tables : codes, articles, versions_articles, jurisprudences, favoris).

Créer le module main/database.js (Main process) exposant des méthodes CRUD via IPC (db:getArticle, db:searchArticles, db:saveFavorite).

Implémenter une stratégie de synchronisation delta : à la connexion, comparer un updated_at/version par ressource avec l'API Laravel et ne télécharger que les deltas (pas de full-resync à chaque lancement).

Ajouter un indicateur UI discret (badge dans la TitleBar ou la Sidebar) signalant le mode "Hors-ligne" / "Dernière synchro : il y a X".

Critères d'acceptation :

L'application reste pleinement fonctionnelle en lecture (bibliothèque, favoris) sans réseau.

Le temps de démarrage à froid avec base locale peuplée reste sous 2 secondes.

Aucune requête réseau bloquante n'empêche l'affichage du contenu déjà synchronisé.

Risques : dérive de schéma entre SQLite local et Laravel si les migrations backend ne sont pas répercutées — prévoir un numéro de version de schéma local avec migration automatique.

Étape 2 — Auto-updater silencieux (electron-updater)
Objectif : garantir qu'aucun utilisateur ne consulte une version obsolète de l'application ou une loi périmée dans l'UI.

Tâches :

Intégrer electron-updater dans le Main process, avec vérification au démarrage puis toutes les X heures en arrière-plan.

Mettre en place un canal de publication différencié staging (tests internes) et production (utilisateurs finaux), via electron-builder (publish config, GitHub Releases ou serveur S3 privé).

Télécharger la mise à jour silencieusement ; n'afficher une notification discrète (« Une mise à jour est prête, relancer l'application ») qu'une fois le téléchargement terminé — jamais d'interruption forcée du travail en cours.

Journaliser les échecs de mise à jour (réseau, signature invalide) sans bloquer l'usage de l'app.

Critères d'acceptation :

Une nouvelle version publiée en production est appliquée sans action utilisateur autre qu'un redémarrage volontaire.

Aucun écran de blocage ou pop-up intrusif pendant le téléchargement.

Les builds macOS et Windows sont signés (notarization Apple / code-signing Windows) pour éviter les alertes de sécurité système.

Risques : coût de la notarization Apple et de la signature Windows — à anticiper dans le budget infra avant la mise en production du canal.

Étape 3 — Deep Linking (socialeg://)
Objectif : permettre l'ouverture directe d'une ressource précise (article, outil) depuis un lien externe (email, navigateur web), dans l'application Desktop plutôt que dans le navigateur.

Tâches :

Enregistrer le protocole personnalisé socialeg:// via app.setAsDefaultProtocolClient('socialeg') dans le Main process, pour macOS et Windows.

Définir le mapping d'URLs : socialeg://article/{id}, socialeg://outil/{slug}, socialeg://actu/{id}.

Gérer les événements open-url (macOS) et second-instance (Windows, instance unique) pour router vers la bonne vue de WorkspaceApp.

Côté Web/Landing, ajouter la détection : si l'app Desktop est installée, proposer un bandeau « Ouvrir dans l'application Socialeg Desktop » avant de rediriger.

Critères d'acceptation :

Cliquer sur un lien socialeg://article/42 depuis un email ouvre directement l'application Desktop sur l'Article 42 (lancement à froid ou focus si déjà ouverte).

Aucune régression sur le lancement normal de l'application (double-clic sur l'icône).

Risques : gestion des instances multiples sous Windows — utiliser app.requestSingleInstanceLock() pour éviter l'ouverture de plusieurs fenêtres.

Étape 4 — Audit de couverture fonctionnelle de WorkspaceApp.jsx
Objectif : vérifier que le client Desktop respecte la règle du Superset (aucune fonctionnalité Mobile manquante) avant d'ajouter de nouvelles briques.

Tâches :

Établir une matrice de couverture croisant les 6 pôles fonctionnels (section 4) avec leur état d'implémentation par client (Mobile / Web / Desktop).

Identifier les écarts : fonctionnalités présentes sur Mobile/Web mais absentes du Workspace Desktop.

Prioriser le combler des écarts liés aux Pôles 1 et 3 (Simulateurs RH, Bibliothèque) en premier, car ce sont les moteurs d'usage quotidien et de conversion Premium.

Documenter la matrice dans un fichier docs/feature-parity-matrix.md versionné avec le code, à tenir à jour à chaque sprint.

Critères d'acceptation :

Matrice complète livrée et validée.

Zéro fonctionnalité "Mobile-only" non justifiée (une absence doit être un choix produit documenté, jamais un oubli).

Étape 5 — Connexion du Pôle 1 (Simulateurs RH) à l'API Laravel — cas pilote
Objectif : valider le pipeline data end-to-end (Laravel → TypeScript → UI) sur un cas d'usage concret avant de le généraliser aux 5 autres pôles.

Tâches :

Choisir le simulateur pilote (recommandé : Calculateur de congés payés, logique métier la plus simple à valider).

Définir/valider la ressource API Laravel correspondante (/api/simulateurs/conges) et son contrat de données (payload d'entrée, résultat, base légale citée).

Générer les interfaces TypeScript strictement alignées sur cette API Resource.

Implémenter le composant front (formulaire + résultat + export PDF) en respectant le design system (section 6.1 ci-dessous) sans aucune déviation visuelle.

Ajouter la gestion d'erreur (validation des champs, indisponibilité API) avec fallback gracieux si hors-ligne (calcul local possible si la règle légale est déjà en base SQLite).

Critères d'acceptation :

Le simulateur pilote fonctionne en ligne et hors-ligne (grâce à SQLite, étape 1).

Le résultat cite explicitement l'article de loi appliqué.

Ce pipeline devient le template de référence documenté pour l'implémentation des Pôles 2, 4, 5, 6.

7. Protection stricte du Design System (priorité absolue)
Contexte critique : un incident déjà survenu sur ce projet a vu l'IA fusionner par erreur les interfaces de la Landing Page et du Workspace suite à une instruction ambiguë, dénaturant la charte visuelle. Cette section a pour but d'empêcher toute récidive. Aucune tâche de la section 6 ne doit être exécutée si elle implique une déviation des règles ci-dessous.

7.1 Charte visuelle de référence (source unique de vérité)
Élément	Valeur imposée
Couleur primaire	#144B39 (vert profond) — jamais approximée ou remplacée
Fond application	#F5F5F7 (gris très clair) ou blanc pur selon le composant
Police	Lexend Deca (font-lexend), aucune autre famille de police
Coins arrondis	rounded-2xl / rounded-3xl / 24px / 32px selon le composant — jamais d'angles droits sur les cartes
Bordures	Ultra-fines, border-gray-200 (parfois à 60 % d'opacité), jamais de bordures épaisses ou colorées par défaut
Ombres	Douces uniquement (shadow-sm/shadow-md), jamais d'ombres dures ou de drop-shadow marquées
Iconographie	Exclusivement lucide-react, taille et poids de trait cohérents dans toute l'app
Références esthétiques	Apple Developer / Linear / Notion / Stripe Docs — jamais de style "bulles/cartes flottantes" générique ou de gradients criards hors des blocs Premium définis
Tokens CSS	--accent-color, --bg-app, --bg-card, --background, --foreground — toute nouvelle couleur doit être ajoutée comme variable, jamais en valeur brute (hex) dans le JSX
7.2 Règles anti-dénaturation (à faire respecter par l'IA Antigravity avant chaque génération)
Isolation stricte des fichiers : chaque prompt/tâche doit explicitement circonscrire son périmètre (« Tu travailles UNIQUEMENT sur le fichier X.jsx. Ne touche aucun autre fichier »). Ne jamais laisser l'IA modifier WorkspaceApp.jsx, LandingPage.jsx et TitleBar.jsx dans une même génération.

Aucune régénération globale : interdiction de demander une refonte "générale" d'un écran existant qui fonctionne ; toute évolution doit être un diff ciblé sur un composant précis.

Contrôle avant/après obligatoire : avant toute tâche de génération UI, prendre un screenshot ou noter l'état actuel du composant concerné. Après génération, comparer visuellement pour détecter toute dérive de style (couleur, arrondi, police, espacement).

Réutilisation systématique des composants existants : avant de créer un nouveau composant de carte, bouton ou badge, vérifier s'il existe déjà un équivalent (Bento card, badge de catégorie, TitleBar) et le réutiliser plutôt que d'en générer un nouveau divergent.

Rollback immédiat en cas de doute : en cas de mélange d'interfaces ou de dérive visuelle détectée, utiliser immédiatement l'historique/undo (Ctrl+Z ou revert Git) plutôt que de tenter une correction incrémentale risquée.

Validation par variables, jamais par valeurs codées en dur : toute couleur, rayon ou ombre doit provenir d'une variable Tailwind/CSS existante de la charte (section 7.1) ; le code généré contenant une couleur hex brute non listée doit être rejeté.

Cohérence cross-thème obligatoire : tout nouveau composant doit être testé en mode clair et sombre avant validation, car les tokens CSS doivent s'adapter automatiquement au thème système macOS/Windows.

Pas de nouvelle dépendance UI sans validation : n'introduire une nouvelle librairie de composants (autre que lucide-react et les primitives déjà en place) qu'après validation explicite, pour éviter une incohérence stylistique avec l'existant.

7.3 Procédure de génération recommandée pour Antigravity
Pour chaque tâche UI de la roadmap (section 6), formuler le prompt selon ce gabarit fixe :

Rappel du fichier unique concerné et interdiction explicite de toucher aux autres.

Rappel des tokens CSS et de la police à utiliser (jamais de valeurs en dur).

Description fonctionnelle précise du composant à produire ou modifier.

Demande explicite de compatibilité mode clair/sombre.

Demande de code TypeScript propre, sans dépendance nouvelle non validée.