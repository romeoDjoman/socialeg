# Historique des Modifications (Changelog)

Ce fichier liste les modifications effectuées pour charger dynamiquement les ressources juridiques depuis la base de données afin de permettre un retour en arrière (rollback) si nécessaire.

## [Date du jour] (En cours)

### Backend
1. **Modèle `Resource.java`**
   - Ajout du champ `Integer downloads`.
   - Ajout du champ `Double rating`.
   - Initialisation avec des valeurs par défaut (`0` et `0.0`).
2. **`DataLoader.java`** (À venir)
   - Remplacer les catégories mockées par les identifiants utilisés dans le frontend (`code`, `textes`, `decrets`, `modeles`, `publications`, `mediatheque`).
   - Générer de fausses données (Code du travail CI, Textes d'applications, etc.) correspondant aux mocks du frontend.

### Frontend
- (Les modifications frontend suivront)
