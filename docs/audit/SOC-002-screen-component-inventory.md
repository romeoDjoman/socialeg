# SOC-002 — Inventaire des écrans et composants

**Statut du dépôt :** aucun écran ni composant existant à inventorier.  
**Objet :** inventaire cible, sans création de pages métier.

## Parcours MVP et écrans cibles

| Domaine | Écran cible | Public | État |
| --- | --- | --- | --- |
| Public | Accueil, offre, ressources et contact | Tous | À concevoir |
| Identité | Connexion, inscription, récupération d’accès | Tous | À concevoir |
| Contexte | Choix d’organisation et de rôle actif | Utilisateurs multi-contextes | Prototype de sélection livré — sans autorisation réelle |
| Employeur/RH | Tableau de bord, équipe, dossiers, documents, obligations | Employeurs/RH autorisés | Tableau de bord structurel livré — rubriques à raccorder |
| Salarié/assuré | Tableau de bord, droits, dossiers, documents, accompagnement | Salariés/assurés | Tableau de bord structurel livré — rubriques à raccorder |
| Commun | Dossiers, documents, catalogue validé, messages, notifications, compte | Tous | États vides Dossiers/Documents livrés ; le reste est à concevoir |
| Opérations | File de dossiers, affectations, revue documentaire | Équipe Socialeg / partenaires autorisés | À concevoir |
| Administration | Référentiel, offres, accès, audit | Administrateurs | À concevoir |

Les écrans relatifs aux simulations, contrats, prestations et tarifs restent des **emplacements produit**. Leur contenu et leurs actions ne doivent être développés qu’après validation métier et juridique.

## Inventaire de composants cible

| Niveau | Composants | Conditions de réutilisation |
| --- | --- | --- |
| Fondation | couleur, typographie, espacement, rayon, ombre, grille, icônes | Utiliser les tokens du design system ; aucune couleur métier codée en dur |
| Primitives | bouton, lien, champ, sélection, case, alerte, badge, séparateur, skeleton | Accessibles au clavier, états chargement/erreur/inactif obligatoires |
| Composition | carte, panneau, onglets, tableau, filtre, pagination, étapeur, fil d’Ariane | Prévoir les états vide, chargement, erreur et données partielles |
| Domaine neutre | carte de dossier, liste de documents, chronologie, bloc d’autorisation, bloc de source | Aucun avis juridique implicite ; une source et une date peuvent être affichées |
| Layout | en-tête public, navigation applicative, sélecteur de contexte, barre latérale, pied de page | Les données changent selon le contexte actif et les autorisations |

## Critères d’acceptation de l’inventaire

- Un même compte peut changer entre contexte personnel et organisationnel sans créer un second compte.
- Les éléments d’employeur et de salarié ne partagent pas leurs données par défaut.
- Aucun composant n’affiche un taux, une échéance légale ou un résultat de calcul en valeur de production sans source et validation associées.
