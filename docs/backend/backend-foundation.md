# Fondations backend — état et raccordement

## Architecture retenue

Laravel est l’unique propriétaire de la base de données, des migrations, de Sanctum et des autorisations effectives. Socialeg Web consomme l’API Laravel ; il ne se connecte jamais directement à la base et ne possède pas de migration parallèle.

Le backend Laravel audité se trouve dans `socialeg_laravel/` et fournit déjà l’identité, les actualités, analyses, ressources, documents juridiques, experts, magazines et l’administration Filament.

## Ce qui est prêt dans Socialeg Web

- Point de configuration de la connexion Laravel : `LARAVEL_API_BASE_URL`.
- Routes BFF d’authentification Web : `POST /api/auth/login`, `POST /api/auth/register`, `POST /api/auth/logout`, `GET /api/auth/me`.
- Endpoint de disponibilité : `GET /api/health`.
- Endpoint de contrat de session : `GET /api/v1/session`.
- Espaces Web reliés par BFF : contextes, dossiers, documents privés, téléchargement autorisé, favoris, notifications et compte.
- Cookies de session HTTP-only ; aucun jeton Laravel n’est écrit dans `localStorage`.
- Exemple de variable serveur dans `.env.example`, sans valeur ni secret.

## Extension Laravel ajoutée — migration exécutée localement

La migration `2026_11_09_000000_create_workspace_tables` a été exécutée avec succès dans la base PostgreSQL locale, en lot 11. Les tables `organizations`, `workspace_cases`, `workspace_documents`, `user_bookmarks` et `lexicon_entries` ont été vérifiées après migration.

Les fichiers ajoutés couvrent :

- entités et migration pour organisations, membres, dossiers, participants, documents, grants d’accès, favoris et lexique ;
- API protégées pour les contextes, organisations, dossiers, documents, favoris et notifications ;
- dépôt de document dans le disque Laravel `local` privé (`storage/app/private`), téléchargement après autorisation et partage de document explicite ;
- recherche du lexique public publié.

Les routes ont été vérifiées avec `php artisan route:list` et les nouveaux contrôleurs avec `php -l`.

## Tests d’autorisation

La suite Laravel est maintenant isolée sur SQLite en mémoire dans `phpunit.xml`. Le test `WorkspaceAuthorizationTest` couvre l’accès refusé aux dossiers d’organisation, la gestion par un responsable RH actif, la confidentialité par défaut des documents, le partage par le seul propriétaire, la révocation et le refus d’un chemin de stockage appartenant à un autre utilisateur.

La suite complète a été exécutée avec succès : 8 tests et 18 assertions. Les données et fichiers de la base PostgreSQL locale ne sont pas utilisés par ces tests.

## Garanties intégrées

- Un contexte personnel n’est accessible qu’à la personne concernée.
- Un dossier d’organisation est visible par ses participants, son créateur propriétaire ou les responsables RH/owners de l’organisation ; une simple appartenance ne suffit pas.
- Un document personnel n’est partagé que par un grant explicite actif, non expiré et accordé au bon destinataire. Son rattachement à un dossier ne le partage pas automatiquement.
- Le stockage des fichiers reste privé ; l’analyse antivirus, la conservation et les preuves d’audit restent à intégrer avant production.

## Configuration en attente

La suite consiste à :

1. compléter la couverture par les cas participant et grant expiré avant la mise en production de documents ;
2. définir l’annuaire ou le flux d’invitation requis avant d’exposer l’interface de partage de document à des destinataires nommés ;
3. fixer la politique d’analyse antivirus et la limite de fichier de production.
