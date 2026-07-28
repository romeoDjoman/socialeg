# 📱 AUDIT 360° ARCHITECTURE MOBILE FLUTTER — SOCIALEG

**Date :** 28 Juillet 2026  
**Rôle :** CTO Mobile & Expert Lead Architecte Flutter  
**Périmètre :** Application Mobile iOS & Android (`Socialeg_mobile`)  

---

## 1. Risque App Store / Play Store & Modèle Économique ("Reader App" & Stripe)

### 🚨 Diagnostic & Risques
Dans le code actuel (`lib/presentation/components/premium_paywall.dart`), le bouton de souscription "Gérer mon abonnement en ligne" déclenche l'ouverture directe d'une URL web de paiement Stripe via `launchUrl()` :

```dart
// Code actuel dans premium_paywall.dart
final url = await authProvider.createCheckoutSession();
if (await canLaunchUrl(uri)) {
  await launchUrl(uri, mode: LaunchMode.externalApplication);
}
```

* **Guideline 3.1.1 (In-App Purchase)** : Tout achat de contenu numérique utilisable dans l'application doit passer par le système In-App Purchase d'Apple (taxe 15% à 30%). Insérer un lien, un bouton ou du texte incitant à payer sur un site externe entraîne un **rejet immédiat lors du Review App Store**.
* **Guideline 3.1.3(a) (Reader Apps Entitlement)** : Apple autorise les applications de lecture (livres, journaux, magazines) à demander une dérogation spéciale (*External Link Account Entitlement*). Cependant :
  1. L'entitlement doit être préalablement approuvé par Apple sur le compte Developper.
  2. Le lien **ne doit pas** mener directement à une page de paiement/checkout pré-remplie.
  3. L'UI doit obligatoirement présenter la pop-up système officielle d'information Apple avant d'ouvrir le navigateur.
  4. Aucun prix ni mention de tarif ne doit être affiché dans l'application si l'IAP n'est pas utilisé.
* **Google Play Store Policy** : Google exige l'utilisation de Google Play Billing pour tout contenu digital. Le contournement par lien web sans l'API *User Choice Billing* entraîne la suppression de l'application du Play Store.

### 💡 Solutions & Corrections Flutter
* **Option A (Recommandée) : In-App Purchase Natif (`in_app_purchase`)** : Utiliser IAP pour les souscriptions mobiles (App Store / Play Store) et conserver Stripe uniquement pour l'application Web.
* **Option B : Strict Reader App (Zéro-Lien Externe)** : Conserver un écran de connexion unique ("Accès réservé aux abonnés. Connectez-vous.") sans aucun bouton d'achat, tarif, ni lien externe de paiement.

---

## 2. Architecture "Offline-First" & Synchronisation (Sqflite vs API)

### 🚨 Diagnostic & Risques
Le service `OfflineService` (`lib/core/services/offline_service.dart`) stocke des objets JSON monolithiques (`structure JSON`) sans versioning, hash d'intégrité, ni politique de rafraîchissement.

* **Péremption du Cache** : Un texte juridique réformé sur le backend reste valide indéfiniment dans Sqflite sans vérification de péremption.
* **Absence de Sync Différentielle** : La modification d'un seul article nécessite le téléchargement et le ré-encodage complet du document de plusieurs mégaoctets.

### 💡 Solutions & Corrections Flutter
* **Pattern "Stale-While-Revalidate" avec ETag / SHA-256 Hash** : Rendre le texte local instantanément tout en vérifiant en arrière-plan une en-tête `HEAD /api/documents/{id}/version`.
* **Schéma Relationnel SQLite** : Normaliser la base de données en tables `documents`, `nodes` et `articles` pour des mises à jour granulaires sans surcoût réseau.
* **Badging Visuel** : Indiquer à l'utilisateur l'état de fraîcheur des données ("À jour", "Mode Hors-Ligne - Version du [Date]").

---

## 3. Performances de Rendu & Recherche Locale (FTS & RAM)

### 🚨 Diagnostic & Risques
* **Rendu HTML Lourd (`flutter_html`)** : Instancie des milliers de sous-widgets DOM pour un document de 500+ articles, provoquant une consommation RAM > 350 MB et des chutes de FPS lors du défilement rapide.
* **Recherche Globale en Mémoire** : `GlobalSearchProvider` effectue 5 appels API simultanés et décode de lourds JSONs directement sur le thread UI principal, bloquant le rendu pendant la saisie.

### 💡 Solutions & Corrections Flutter
* **Indexation SQLite FTS5 (Full-Text Search)** : Créer une table virtuelle `articles_fts` avec l'extension unicode61 pour des recherches textuelles ultra-rapides (< 15ms) hors-ligne.
* **Calculs en Arrière-Plan (`Isolate.run`)** : Déporter le parsing JSON et la tokenisation sur des Isolates secondaires pour maintenir l'UI à 60/120 FPS.
* **Virtualisation du Rendu** : Remplacer `flutter_html` par un composant optimisé basé sur `RichText` / `TextSpan` virtualisé via `ListView.builder`.

---

## 4. Ergonomie Juridique Mobile (Mobile UX)

### 🚨 Diagnostic & Risques
Lire de longs textes juridiques sur des écrans de 6 pouces provoque de la fatigue visuelle et des frictions de manipulation :
* Pas de contrôle dynamique de la taille de police et des thèmes de lecture (Sépia / Mode nuit).
* Pas de retour visuel clair sur la mise en cache hors-ligne.
* Absence de système de copie enrichie avec citation juridique automatique.

### 💡 Solutions & Corrections UI/UX Flutter
* **Panneau de Réglages de Lecture (`ReaderSettingsSheet`)** : Slider de taille de police (12pt-24pt), choix typographique (Inter, Merriweather), et modes de contraste (Papier/Sépia/Sombre).
* **Gestionnaire de Téléchargement** : Bouton d'état hors-ligne interactif avec barre de progression.
* **Copie avec Citation Automatique** : Enrichir le menu contextuel natif de sélection de texte pour générer automatiquement la citation légale officielle (ex: *"Art. 14.1, Code du Travail (Source: Socialeg)"*).

---

## 5. State Management (Provider vs Scalabilité)

### 🚨 Diagnostic & Risques
14 `ChangeNotifierProvider` sont enregistrés dans un `MultiProvider` racine (`lib/main.dart`).

* **Rebuilds Indésirables** : Appeler `notifyListeners()` risque de reconstruire des sous-arbres entiers d'UI si la segmentation n'est pas parfaite.
* **Couplage & Testabilité** : Les `ChangeNotifier` accumulent de la logique métier et du state mutable difficilement testable unitairement sans mock de Flutter.

### 💡 Recommandation & Migration Riverpod 2.x
* Migrer vers **Riverpod 2.x** (`AsyncNotifier`, `StreamProvider`, `autoDispose`) pour isoler le state du `BuildContext`, sécuriser les états asynchrones (`Data`, `Loading`, `Error`) et simplifier la synchronisation SQLite/API.

---
