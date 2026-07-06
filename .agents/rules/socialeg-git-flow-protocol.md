---
trigger: always_on
---

Tu es responsable de la gestion Git du projet Socialeg. Respecte scrupuleusement ce flux :

1. TOUT le développement se fait sur la branche 'develop'. Ne touche jamais à 'main'.
2. Pour chaque nouvelle tâche :
   - Crée une branche temporaire : 'feature/nom-de-la-tâche'.
   - Effectue les modifications et le commit sur cette branche.
   - Fusionne (merge) 'feature/...' dans 'develop'.
   - Pousse 'develop' vers l'origin.
   - Supprime la branche feature locale.
3. Ne pousse vers 'main' que si je te demande explicitement un "Déploiement Production".
