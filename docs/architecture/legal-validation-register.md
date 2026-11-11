# Registre de validation juridique

Ce registre interdit d’implémenter ou publier une règle de droit social ivoirien avant son contrôle par une personne compétente désignée par Socialeg.

| Élément | État actuel | Exigence avant publication |
| --- | --- | --- |
| Contenu explicatif de droit du travail | Non validé | source primaire/fiable, relecture, date de vérification |
| Contenu de prévoyance sociale | Non validé | source primaire/fiable, relecture, date de vérification |
| Modèle de contrat ou document | Non validé | périmètre, version, auteur/relecteur, conditions d’usage |
| Simulateur ou calcul | Non validé | base juridique, paramètres, hypothèses, tests, validation et version |
| Montant, taux, plafond, délai | Non validé | source et date d’effet ; aucune valeur en dur sans preuve |
| Prestation commercialisée | À définir | propriétaire, éligibilité, prix, SLA, intervenant, validation commerciale |
| Partenaire | À définir | statut, habilitation, territoire, contrat et règles d’affectation |

## Statuts autorisés

- `brouillon` : travail interne, non visible publiquement.
- `en_revue` : visible uniquement aux personnes habilitées à valider.
- `validé` : publiable pour le périmètre et la période indiqués.
- `retiré` : non publiable ; conservé pour l’historique et l’audit si nécessaire.

Une interface ne doit jamais afficher `validé` si cette donnée n’est pas portée par le contenu lui-même. En attendant, les écrans ne présentent que des structures neutres et orientent vers un accompagnement humain.
