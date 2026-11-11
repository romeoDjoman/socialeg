# Authentification et contexte actif — frontière d’implémentation

## État livré

Le parcours visuel d’authentification et l’espace de travail sont disponibles. Le contexte choisi dans `/espace` est mémorisé uniquement dans le navigateur via `localStorage`, afin de tester la cohérence de l’interface entre deux visites.

Cette persistance est un mécanisme de maquette : elle ne crée ni session authentifiée, ni compte, ni autorisation, ni partage de données. Le client ne doit jamais être la source de vérité des droits d’accès.

## Ce qui reste à décider

Un fournisseur d’identité n’a pas encore été choisi. Avant tout raccordement réel, Socialeg doit valider :

1. le fournisseur d’identité et le mode de connexion (mot de passe, lien à usage unique, SSO, autre) ;
2. le niveau de vérification requis selon les catégories de compte ;
3. la politique MFA, récupération de compte, durée de session et déconnexion ;
4. le stockage serveur des sessions et des appartenances organisationnelles ;
5. les événements d’audit relatifs à la connexion, au changement de contexte et aux délégations.

## Contrat cible côté serveur

Lorsque le fournisseur sera retenu, l’application doit exposer à l’interface une session minimale contenant l’utilisateur authentifié et les contextes réellement disponibles. Le serveur doit ensuite contrôler, pour chaque requête :

- l’identité de la session ;
- l’appartenance à l’organisation ou la propriété de la donnée ;
- le rôle et la délégation actifs ;
- une éventuelle autorisation explicite de partage ;
- la portée exacte de la ressource demandée.

Un identifiant de contexte fourni par l’URL, le navigateur ou le stockage local est une intention d’interface, jamais une preuve d’autorisation.
