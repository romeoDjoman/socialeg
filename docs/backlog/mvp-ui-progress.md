# Progression UI MVP — après le socle et les fonctionnalités complètes

## Livré

- **Site Public et Acquisition :**
  - Accueil enrichie (`/`) avec en-tête public unifié, présentation des deux parcours, chiffres clés, repères réglementaires ivoiriens et footer complet.
  - Page Découverte Employeurs & RH (`/employeurs`) : contrats, conformité CNPS, procédures disciplinaires, sécurité multi-utilisateurs.
  - Page Découverte Salariés & Assurés (`/salaries`) : droits du travail, démarches CNPS, rupture de contrat et garantie absolue de confidentialité.
  - Catalogue des Prestations (`/services`) : grille complète des 14 prestations Travail (TRAV-01 à TRAV-08) et Prévoyance sociale (PREV-01 à PREV-06), reliée directement au parcours de demande.
  - Outils & Prévoyance (`/outils`) : présentation des bases légales (art. 25.1 congés, art. 18.15 indemnités, régimes de cotisations CNPS) et guides avec avertissement méthodologique.
  - Tarifs & Formules (`/tarifs`) : présentation comparative des offres (Libre, Salarié/Assuré, Entreprise/RH) avec rappel de l'accès libre pendant la phase d'homologation.
  - Foire aux Questions (`/faq`) : FAQ thématique détaillée (généralités, employeurs, salariés, sécurité documentaire).
  - Formulaire de Contact & Orientation (`/contact`) : aiguillage par profil, coordonnées d'Abidjan et prise en charge.
  - Pages Légales dynamiques (`/legal/[slug]`) : CGU (`/legal/cgu`), Confidentialité & Données ARTCI (`/legal/confidentialite`), Mentions légales (`/legal/mentions-legales`), Cookies (`/legal/cookies`).
- **Workspace et Suivi Approfondi :**
  - **Parcours Transactionnel de Demande (`/demande?service=...`)** : formulaire de qualification avec sélection du contexte (personnel vs organisationnel), description, dépôt de pièces justificatives initiales, création du dossier (`WorkspaceCase` au statut `submitted`) et redirection vers la vue détaillée.
  - **Vue Détaillée d'un Dossier (`/dossiers/[id]`)** : statut, historique, pièces rattachées avec téléchargement direct, formulaire de rattachement de documents et changement de statut.
  - **Gestion d'Organisation & Délégations RH (`/organisations/[id]`)** : consultation des informations d'organisation, liste des membres avec leurs rôles (`owner`, `rh_manager`, `authorized_representative`) et formulaire d'habilitation pour les gestionnaires.
  - **Partage Explicite de Documents (Grants)** : bouton de partage sur chaque document permettant d'octroyer un droit nominatif (`Lecture seule` ou `Contribution`) révocable à tout moment.
  - **API BFF Complétées** :
    - `POST /api/workspace/documents/[documentId]/grants`
    - `GET /api/workspace/organizations/[organizationId]/members`
    - `POST /api/workspace/organizations/[organizationId]/members`
    - `GET /api/workspace/cases/[caseId]`
    - `PATCH /api/workspace/cases/[caseId]`
  - Vue Détaillée d'un Expert (`/experts/[id]`) : biographie, rôle, domaine juridique et lien depuis l'annuaire.
  - Authentification et gestion de compte avec support des 4 profils réels (`Particular`, `Enterprise`, `Lawyer`, `Student`).
  - Session Web HTTP-only, sélecteur de contexte personnel/organisation, dépôt privé de documents avec classification et téléchargement sécurisé.

## Garde-fous maintenus

- Laravel (`socialeg_laravel`) demeure l’unique autorité sur les sessions, les données et les autorisations.
- Aucune donnée d'un salarié n'est partagée avec son employeur par défaut.
- Aucun paiement en ligne ou facturation CB/Mobile Money n'est activé avant homologation formelle.
- Les simulateurs indiquent explicitement leur valeur informative et ne remplacent pas les décomptes officiels.

## Prochains incréments recommandés

1. Homologation réglementaire du catalogue commercial avant activation des paiements.
2. Configuration SMTP de production pour les e-mails transactionnels.
3. Intégration de l'analyse antivirus sur le stockage privé de documents.
