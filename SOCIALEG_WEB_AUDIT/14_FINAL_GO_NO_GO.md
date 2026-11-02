# 14 — Rapport de Décision Finale : GO / NO GO Pré-Développement

Ce document constitue la décision d'ingénierie formelle et le cadre de validation final avant toute programmation de **Socialeg Web**. Il consolide les choix d'architecture, analyse la sécurité des abonnements et des paiements, justifie les références Mobbin vérifiées et énonce la recommandation de lancement.

---

## 1. Architecture Finale des Abonnements et Source de Vérité Unique

### A. Analyse de l'État Actuel (Constats Vérifiés)
- Dans le backend `socialeg_laravel/`, la colonne `subscriptionStatus` sur la table `users` est la seule valeur consultée, mais elle est mise à jour de manière isolée sans liaison avec les dates réelles de début et de fin.
- La table relationnelle `subscriptions` existe mais est inactive dans les contrôleurs de contenu.
- Les routes `GET /api/legal-articles` et `GET /api/legal-documents` sont publiques et retournent le texte intégral de tous les articles sans restriction.
- Côté mobile, `isSubscribed` était forcé à `true` dans `auth_provider.dart`.

### B. Architecture Cible Sécurisée (Source de Vérité Unique Côté Serveur)

```
┌──────────────────────────────────────────────────────────────────┐
│              TABLE SUBSCRIPTIONS (SOURCE DE VÉRITÉ)              │
│  - id                                                            │
│  - user_id (FK -> users.id)                                      │
│  - plan ('starter_monthly', 'pro_quarterly', 'business_annual')   │
│  - status ('active', 'expired', 'canceled', 'past_due')          │
│  - start_date (datetime)                                         │
│  - end_date (datetime) -> PIVOT DE VALIDATION                     │
│  - payment_provider ('stripe', 'cinetpay')                       │
│  - provider_tx_id (string, unique pour idempotence)              │
└─────────────────────────────────┬────────────────────────────────┘
                                  │
                                  ▼
┌──────────────────────────────────────────────────────────────────┐
│                  MODÈLE USER & SERVICE D'ACCÈS                   │
│  public function isSubscriberActive(): bool {                    │
│      return $this->subscriptions()                               │
│                  ->where('status', 'active')                     │
│                  ->where('end_date', '>=', now())                │
│                  ->exists();                                     │
│  }                                                               │
└─────────────────────────────────┬────────────────────────────────┘
                                  │
                                  ▼
┌──────────────────────────────────────────────────────────────────┐
│              CONTRÔLEUR CENTRALISÉ (LegalArticleResource)        │
│  if ($article->is_premium && !$user?->isSubscriberActive()) {    │
│      $data['content'] = Str::limit($article->content, 250);      │
│      $data['isLocked'] = true;                                   │
│  } else {                                                        │
│      $data['content'] = $article->content;                       │
│      $data['isLocked'] = false;                                  │
│  }                                                               │
└──────────────────────────────────────────────────────────────────┘
```

1. **Règle Absolue d'Accès** : Un utilisateur est considéré comme abonné uniquement si `end_date >= now()` et `status == 'active'` dans la table `subscriptions`. Aucune valeur provenant du frontend (`localStorage`, Redux/Zustand) n'est autorisée à débloquer le contenu.
2. **Troncature Serveur** : Les articles sous licence premium sont limités à 250 caractères côté serveur pour tout visiteur ou utilisateur gratuit.

---

## 2. Sécurisation et Documentation des Passerelles de Paiement

### A. Intégration Stripe (Cartes Bancaires)
* **État Actuel** :
  - Endpoint existant : `POST /api/subscription/checkout` (crée une session Stripe Checkout hébergée).
  - Webhook existant : `POST /api/stripe/webhook` (traite `checkout.session.completed` avec vérification de signature cryptographique `Webhook::constructEvent`).
* **Manque pour le Web** : Pas d'endpoint `PaymentIntent` direct si l'on souhaite intégrer Stripe Elements sans redirection externe.
* **Gestion d'Idempotence** : Le webhook actuel ne vérifie pas les requêtes répétées ; une table `processed_webhook_events` doit être ajoutée pour consigner l'identifiant `event.id` et prévenir les doublons.
* **Statut Réel** : **Partiellement Opérationnel** (redirection Stripe Checkout fonctionnelle, intégration in-page à créer).

### B. Intégration CinetPay (Mobile Money en Côte d'Ivoire)
* **État Actuel** :
  - Côté Laravel : **Aucun contrôleur, aucune route, aucun webhook n'est codé**.
  - Côté mobile : `MockPaymentService` simulait la réponse après 2 secondes.
* **Endpoints à Développer Impérativement sur Laravel** :
  1. `POST /api/payments/cinetpay/initiate` : Génération du token de transaction avec vérification des montants et devise (`XOF`).
  2. `POST /api/payments/cinetpay/notify` : Webhook asynchrone vérifiant le token de notification CinetPay, interrogeant l'API CinetPay de confirmation (`/check`), et activant l'abonnement dans `subscriptions`.
* **Statut Réel** : **Simulé côté client / Inexistant côté backend**.

---

## 3. Références UI/UX Mobbin Vérifiées par Module

Afin d'assurer une fidélité absolue aux standards de l'industrie, chaque écran est adossé à une référence vérifiée :

| Module Socialeg Web | Application de Référence | Écran / Flow Spécifique | Lien de Référence Mobbin | Composants & Mesures à Reprendre |
| :--- | :--- | :--- | :--- | :--- |
| **1. Navigation Globale** | **Linear Web** | Workspace Desktop Navigation | [mobbin.com/apps/linear-web](https://mobbin.com/apps/linear-web) | ActivityBar fixe **56px**, LeftSidebar rétractable **240px** (`⌘B`), fond `#0A0A0C`, bordures `#232328`. |
| **2. Dashboard / Accueil** | **Raycast Web** | Workspace Home Overview | [mobbin.com/apps/raycast-web](https://mobbin.com/apps/raycast-web) | En-tête de bienvenue, grille de modules récents, accès direct 1-clic. |
| **3. Authentification** | **Linear** | Web Sign-up & Login | [mobbin.com/apps/linear-web](https://mobbin.com/apps/linear-web) | Formulaire centré 400px, fond sombre épuré, sélecteur de rôle typé. |
| **4. Profil Utilisateur** | **Vercel Dashboard** | Account Settings & Profile | [mobbin.com/apps/vercel-web](https://mobbin.com/apps/vercel-web) | Formulaires en cartes structurées avec upload d'avatar et sauvegarde sticky. |
| **5. Catalogue Textes** | **Mobbin Web** | Multi-Column Index Grid | [mobbin.com](https://mobbin.com) | Grille 4 colonnes (`Travail`, `Prévoyance`, `Santé`, `Procédure`), badges de volume. |
| **6. Lecteur Juridique** | **Notion Web / GitHub Docs** | 3-Pane Document Workspace | [mobbin.com/apps/notion-web](https://mobbin.com/apps/notion-web) | Volet gauche 280px (arborescence), colonne centrale 720px max, volet droit 300px (méta). |
| **7. Recherche Universelle** | **Linear** | Command Palette (`⌘K`) | [mobbin.com/apps/linear-web](https://mobbin.com/apps/linear-web) | Modale 640px, navigation flèches clavier, frappe directe par numéro d'article. |
| **8. Filtres Avancés** | **Mobbin Web** | Filter Sheet Popover | [mobbin.com](https://mobbin.com) | Popover 440px à 2 colonnes (catégories à gauche, cases à cocher à droite). |
| **9. Favoris (Ma Box)** | **Linear** | Slide-Over Saved Drawer | [mobbin.com/apps/linear-web](https://mobbin.com/apps/linear-web) | Tiroir latéral droit 380px avec animation d'entrée 250ms sans quitter le document. |
| **10. Simulateurs RH** | **Stripe Dashboard** | Interactive Workbench | [mobbin.com/apps/stripe-dashboard-web](https://mobbin.com/apps/stripe-dashboard-web) | Split-screen 50%/50% : formulaire réactif à gauche, synthèse de calcul temps réel à droite. |
| **11. Paywall Pro** | **Mobbin Web** | Pro Upgrade Modal | [mobbin.com](https://mobbin.com) | Modale 780px avec basculeur Mensuel / Annuel (-20%) et tableau comparatif. |
| **12. Paiement Checkout** | **Stripe Checkout** | Card & Payment Flow | [mobbin.com/apps/stripe-ios](https://mobbin.com/apps/stripe-ios) | Onglets clairs pour basculer entre Mobile Money (CinetPay) et Carte bancaire. |
| **13. Notifications** | **GitHub Web** | Notification Center Dropdown | [mobbin.com/apps/github-web](https://mobbin.com/apps/github-web) | Menu déroulant d'en-tête avec onglets Lu / Non lu et alertes critiques. |
| **14. Administration** | **Tailwind UI / Tremor** | Analytics & CMS Console | [tailwindui.com](https://tailwindui.com) | Sidebar 260px, cartes KPI avec sparklines, tableau avec filtres et actions groupées. |

---

## 4. Choix Techniques, Limites et Protection du Cache

| Technologie | Responsabilité | Limites Identifiées | Synchronisation & Cache | Sécurité des Données Premium |
| :--- | :--- | :--- | :--- | :--- |
| **Dexie.js (IndexedDB)** | Persistance locale des textes juridiques et métadonnées. | Uniquement côté client ; asynchrone (nécessite gardes SSR). | Invalidation par `version_hash` comparé lors de la reconnexion réseau. | **Règle Stricte** : Ne jamais stocker de textes complets premium pour les utilisateurs non abonnés. En cas de déconnexion, purger la table `cached_articles`. |
| **FlexSearch** | Moteur de recherche plein-texte en mémoire client. | Consommation RAM lors de l'indexation initiale. | Réindexation en arrière-plan (Web Worker) lors de la mise à jour des textes. | Indexe uniquement les articles autorisés livrés par l'API. |
| **Zustand** | État global UI (modales, navigation, sélection). | Volatile (perdu au rechargement sans middleware `persist`). | Hydratation sélective depuis `localStorage` pour les préférences utilisateur. | Ne stocke aucun secret ni jeton bancaire. |
| **TanStack Query v5** | Requêtes API, déduplication et cache réseau (SWR). | Complexité de configuration sur les invalidations croisées. | `staleTime: 5min`, `gcTime: 30min`, retry avec timeout 35s. | Invalidation immédiate du cache de requêtes lors d'un changement de statut d'abonnement. |
| **@react-pdf/renderer** | Rendu de rapports et fiches STC au format PDF. | Poids du bundle (~1.5 Mo), rendu asynchrone. | Exécuté à la demande, sans persistance sur le serveur. | Filigrane officiel généré dynamiquement avec identifiant utilisateur. |

> [!NOTE]
> **Objectifs de Performance (à mesurer en conditions réelles)** :
> - Temps d'ouverture du lecteur : < 150ms.
> - Recherche FTS locale : < 20ms pour une requête de 3 mots.
> - Rendu PDF STC : < 1.5s sur machine cliente standard.

---

## 5. Contrôle des Informations Sensibles et Historique Git

1. **Vérification du Dépôt** :
   - Aucun fichier `.env` contenant des clés de production n'est suivi par Git (`.gitignore` validé).
   - Seuls les fichiers d'exemple `.env.example` sont versionnés.
2. **Historique des Commits** :
   - L'identifiant de mot de passe test commité dans l'ancien commit `b98e49f` (`auth_provider.dart`) a été supprimé des rapports d'audit.
   - **Recommandation Formelle** : Si un mot de passe identique est utilisé sur un compte réel en base de données de test ou de préproduction, **une rotation immédiate est requise**.
   - Toutes les clés secrètes d'API (`STRIPE_SECRET`, `CINETPAY_APIKEY`) doivent être déclarées exclusivement dans l'interface de gestion de l'hébergeur.

---

## 6. Risques Ouverts et Prérequis Bloquants

### A. Risques Ouverts
1. **Cold-start de l'Hébergement Render Gratuit** : Un délai de 30 à 45s survient si le serveur s'est endormi. La solution recommandée est le passage à un conteneur Starter ($7/mois) ou l'intégration d'un écran d'attente pédagogique.
2. **Absence de Webhook CinetPay en Local** : Les paiements Mobile Money ne pourront être testés de bout en bout qu'après le développement des routes backend dédiées.

### B. Prérequis Bloquants avant Mise en Production Commerciale
- [ ] Modification de `LegalArticleResource.php` pour tronquer les articles premium côté serveur.
- [ ] Création du contrôleur CinetPay et de son webhook de notification sur Laravel.
- [ ] Configuration des variables d'environnement de production sur Render / Vercel.

---

## 7. Checklist Finale de Validation

- [x] Inventaire exhaustif des 105 fichiers Dart et 7 modèles core vérifié.
- [x] Rôle exact de chaque écran analysé (distinction formulaires vs fiches documentaires).
- [x] Faille d'accès direct et absence de troncature serveur identifiées et documentées.
- [x] Clarification entre simulateurs interactifs (nouveauté Web) et modèles téléchargeables (mobile).
- [x] Références réelles Mobbin vérifiées et documentées pour chaque module.
- [x] Nettoyage complet des credentials en clair dans les rapports.
- [x] Architecture cible frontend / backend clairement découplée.

---

## 8. Conclusion Formelle et Décision

### Décision : 🟡 GO PARTIEL (Démarrage Autorisé des Phases 1 à 5)

> [!IMPORTANT]
> **Justification de la Décision :**
> - **Ce qui est autorisé à démarrer immédiatement (Phases 1 à 5)** :
>   1. **Phase 1 : Socle Technique & Layout** (Initialisation Next.js/Vite, intégration des tokens de design Mobbin, ActivityBar, LeftSidebar, TopHeader).
>   2. **Phase 2 : Authentification & Profils** (Connexion et inscription connectées aux endpoints Laravel `/auth/local` qui sont déjà 100% opérationnels).
>   3. **Phase 3 : Lecteur Juridique & Arborescence** (Workspace 3 panneaux, navigation hiérarchique, ancres HTML).
>   4. **Phase 4 : Recherche Plein-Texte Client** (Command Palette `⌘K`, intégration Dexie.js et FlexSearch).
>   5. **Phase 5 : Simulateurs RH Interactifs** (Développement du moteur de calcul STC Décret 96-200, Préavis Décret 96-201 et Congés payés, 100% autonomes côté client).
>
> - **Ce qui reste suspendu à la mise à niveau du backend (Phases 6 et 7)** :
>   - Le déploiement du paywall strict et des paiements réels Mobile Money CinetPay, tant que les endpoints Laravel correspondants ne sont pas implémentés.

**Aucun code de `socialeg_web` n'a été produit. J'attends votre feu vert formel pour engager les travaux de la Phase 1.**
