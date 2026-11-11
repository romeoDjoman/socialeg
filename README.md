# Socialeg Web

Socle produit pour une plateforme consacrée exclusivement au droit social ivoirien : droit du travail et droit de la prévoyance sociale.

## État du chantier

Le socle SOC-001 à SOC-006 est livré : audit, inventaire, design system, skills locaux et architecture. Il est complété par les parcours Web partagés avec Socialeg Mobile : compte Laravel, catalogue éditorial, lecteur de textes, favoris, notifications, dossiers, documents et espaces employeur/RH ou salarié/assuré.

Les prestations métier, simulateurs, règles ou taux de droit social et les paiements restent volontairement hors périmètre tant que leur validation produit et juridique n’est pas faite.

## Démarrage local

```bash
npm run dev
```

Les contrôles disponibles sont `npm run lint` et `npm run build`.

## Routes de fondation

- `/connexion`, `/inscription` : connexion et création de compte Laravel ; la session Web est HTTP-only.
- `/espace`, `/employeur`, `/salarie` : sélection et tableaux de bord des deux contextes MVP.
- `/actualites`, `/textes`, `/analyses`, `/ressources`, `/experts`, `/magazines`, `/lexique`, `/recherche` : catalogue alimenté par Laravel ; le lecteur de textes comprend sommaire et recherche interne.
- `/dossiers`, `/documents`, `/organisations`, `/favoris`, `/notifications`, `/compte` : espace authentifié et données autorisées par Laravel.

Le contexte mémorisé ne donne aucun droit d’accès : Laravel reste l’autorité pour les sessions, rôles, organisations, dossiers et documents.

## Backend Laravel partagé

Socialeg Web consomme le même backend que Socialeg Mobile : Laravel est propriétaire de la base de données, de Sanctum, des migrations et des autorisations. Socialeg Web ne se connecte jamais directement à cette base.

Renseigner `LARAVEL_API_BASE_URL` dans `.env.local` avec l’URL complète de l’API Laravel, suffixe `/api` inclus. Les modules Web préparés pour la parité Mobile sont :

- `/actualites`, `/textes`, `/analyses`, `/ressources`, `/experts` et `/magazines`.

Pour le développement local de ce poste : `LARAVEL_API_BASE_URL=http://127.0.0.1:8000/api`, puis lancer l’application Laravel dans `socialeg_laravel` avec `php artisan serve --host=127.0.0.1 --port=8000`.

Les correspondances Mobile/Laravel/Web et les écarts à combler sont détaillés dans [le plan d’alignement](docs/backend/mobile-laravel-feature-map.md).

## Documents de référence

- [Rapport SOC-001 à SOC-006](docs/backlog/SOC-001-SOC-006-delivery.md)
- [Audit du dépôt](docs/audit/SOC-001-repository-audit.md)
- [Inventaire des écrans et composants](docs/audit/SOC-002-screen-component-inventory.md)
- [Design system Socialeg](docs/design-system/socialeg-design-system.md)
- [Architecture frontend, backend et données](docs/architecture/socialeg-architecture-proposal.md)
- [Registre de validation juridique](docs/architecture/legal-validation-register.md)

Les six skills réutilisables sont dans [skills](skills/).
