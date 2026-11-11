# SOC-001 — Audit du dépôt

**Date :** 9 novembre 2026  
**Statut :** constat bloquant pour l’intégration, sans blocage pour le cadrage

## Constat

Le répertoire de travail `Socialeg 2` est vide au moment de l’audit : aucun dépôt Git, fichier `package.json`, configuration Next.js, fichier source, dépendance, test ou asset n’y est présent.

Il n’existe donc pas de projet Next.js à auditer ou à préserver dans cet espace. Cette constatation remplace tout inventaire technique supposé : aucune technologie, version, convention de routes, composant ou dette existante ne doit être déduite.

## Décisions prises pour SOC-001 à SOC-006

- Aucun fichier de page, route métier, prestation ou simulateur n’a été créé ou modifié.
- Le socle produit est documenté de façon agnostique à la version de Next.js.
- Les tokens du design system sont fournis sans dépendance UI, afin de pouvoir être importés après validation dans le futur projet.
- Les hypothèses de backend et de données sont explicitement des propositions, non une implémentation.

## Prérequis avant l’intégration frontend

1. Mettre à disposition le dépôt Next.js attendu, ou valider la création d’un nouveau squelette Next.js dans ce dossier.
2. Confirmer l’outillage de style souhaité (CSS Modules, Tailwind CSS, autre) et la bibliothèque de composants éventuelle.
3. Confirmer le fournisseur d’authentification, de stockage documentaire, de paiement et l’hébergement avant toute intégration de secrets ou d’API externes.
4. Faire valider le registre juridique avant toute fonctionnalité qui présente une règle, un modèle ou un calcul.
