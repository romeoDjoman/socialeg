# SOC-003 — Design system Socialeg

## Intention

Socialeg doit inspirer rigueur, clarté et accompagnement. Le design privilégie une lecture calme, des actions explicites et une séparation visible entre information, estimation et validation humaine.

## Principes

1. **Compréhensible avant d’être dense.** Une action principale par zone et une terminologie cohérente.
2. **Prudent juridiquement.** Tout contenu juridique variable indique sa source, son statut et sa date de vérification lorsque ces données existent.
3. **Accessible par défaut.** Contraste WCAG AA, focus visible, clavier complet, erreurs rédigées et non signalées uniquement par la couleur.
4. **Deux parcours, un langage.** Les layouts diffèrent selon le contexte, mais les primitives et les états restent identiques.
5. **Aucune promesse calculée sans validation.** Les couleurs d’état expriment un statut de produit, jamais une certitude juridique.

## Fondations

Les valeurs de référence sont disponibles dans [`src/design-system/tokens.css`](../../src/design-system/tokens.css) et [`src/design-system/tokens.json`](../../src/design-system/tokens.json).

| Usage | Token | Valeur |
| --- | --- | --- |
| Identité principale | `--slg-color-brand-700` | `#0D4F4A` |
| Action principale | `--slg-color-brand-600` | `#0F766E` |
| Information | `--slg-color-info-600` | `#1D4ED8` |
| Surface fond | `--slg-color-surface-canvas` | `#F7F8FA` |
| Texte principal | `--slg-color-text-primary` | `#172033` |
| Accent d’accompagnement | `--slg-color-accent-600` | `#B45309` |

La police de base est la pile système sans sérif ; le futur dépôt peut la remplacer par une famille web validée sans modifier les échelles ni les rôles sémantiques.

## Éléments et états

- Bouton principal : une action de progression ou de confirmation par vue ; libellé orienté résultat.
- Bouton secondaire : action réversible ou de navigation.
- Bouton dangereux : employé uniquement pour une action destructive confirmée.
- Badge de statut : `brouillon`, `à compléter`, `en revue`, `validé`, `indisponible` sont préférables à des statuts juridiques ambigus.
- Bloc d’information juridique : type de contenu, statut de validation, dernière vérification, lien vers la source quand elle est disponible.
- Formulaire : aide avant la saisie lorsque nécessaire, erreur liée programmatiquement au champ, conservation des données en cas d’erreur serveur.

## Règles de mise en page

- Conteneur de contenu : largeur maximale 1 280 px, gouttières adaptatives.
- Navigation applicative : barre latérale dès les grands écrans ; navigation condensée sur mobile.
- Tableaux : vue carte alternative ou colonnes prioritaires sur petit écran.
- Chiffres et dates : ne pas adopter de formats réglementaires présumés ; rendre le formatage configurable.

## Contenu et ton

Préférer « Vérifier les informations », « Demander un accompagnement » et « Enregistrer le brouillon » à des formulations définitives. Les mentions d’estimation, de validation, de source et de prochaine étape font partie de l’interface, pas d’un simple avertissement global.
