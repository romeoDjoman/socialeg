# Alignement Socialeg Mobile, Laravel et Socialeg Web

## Décision d’intégration

`socialeg_laravel` est le backend canonique partagé. Mobile et Web doivent consommer son API ; aucune application cliente ne se connecte directement à la base de données Laravel.

La configuration Web attend `LARAVEL_API_BASE_URL`, avec le suffixe `/api`. Les tokens Sanctum, lorsqu’ils seront raccordés, doivent être conservés dans une session Web sécurisée côté serveur ou dans un cookie HTTP-only approprié, jamais dans `localStorage`.

## Fonctionnalités Mobile constatées

| Fonctionnalité Mobile | Endpoint Laravel constaté | État Web |
| --- | --- | --- |
| Inscription, connexion, profil, mot de passe | `/auth/local`, `/auth/local/register`, `/users/me`, `/upload`, `/auth/change-password` | Session Web HTTP-only, quatre profils d’inscription Mobile (`Particular`, `Enterprise`, `Lawyer`, `Student`), édition du profil, photo et changement de mot de passe raccordés |
| Actualités | `/news` | Liste Web et favoris raccordés |
| Textes/documents juridiques | `/legal-documents`, `/document-nodes`, `/legal-articles` | Liste, favoris, lecteur hiérarchique, sommaire et recherche dans le texte raccordés |
| Analyses | `/analyses` | Liste, favoris et lecteur raccordés ; attribution, résumé et avertissement existant de Mobile repris sans modification |
| Ressources et outils | `/resources` | Liste Web et favoris raccordés ; aucun prix ou paiement n’est affiché |
| Experts | `/experts` | Liste Web raccordée |
| Magazines | `/magazines` | Liste Web raccordée |
| Recherche globale | requêtes `query` sur les collections | Recherche Web composée sur actualités, textes, analyses et ressources |
| Notifications | `/notifications`, `PATCH /notifications/{id}/read` | Liste et marquage lu raccordés |
| Enregistrements/box | `/bookmarks` | Enregistrement depuis les rubriques et gestion des favoris raccordés |
| Lexique | `/lexicon` | Recherche et liste des entrées publiées raccordées |
| Administration des actualités | Routes Flutter + Filament Laravel | L’administration reste dans Laravel/Filament ; ne pas la dupliquer côté Web MVP |
| Abonnements et paiements | Routes et modèles existants | Explicitement reporté par décision produit |
| Export PDF / Word | `/legal-documents/{id}/export/pdf`, `/legal-documents/{id}/export/docx` | Non exposé : Laravel le réserve aux abonnés, alors que le paiement est reporté |

## Écarts à traiter dans Laravel avant des parcours métier Web

1. Ajouter des tests de politiques Laravel pour chaque nouvel écran et les cas d’accès refusé.
2. Fournir un annuaire ou une invitation nominative avant d’exposer le partage de documents dans le Web.
3. Configurer une route Web de réinitialisation de mot de passe et la messagerie Laravel avant d’exposer `/auth/forgot-password` et `/auth/reset-password` dans le Web.
4. Versionner le référentiel juridique avec validation métier avant toute fonctionnalité de conseil, simulation ou génération.

## Règle de sécurité

Les contrôles de rôle, d’organisation, de partage de document et d’accès aux dossiers doivent être appliqués par Laravel avant toute réponse API. Socialeg Web peut adapter l’interface, mais ne doit jamais décider seul qu’un utilisateur est autorisé.
