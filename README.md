# Socialeg — Plateforme Numérique du Droit Social Ivoirien

> **Le droit social ivoirien, accessible à tous.**  
> *Plateforme indépendante de référence pour l’accès, la recherche, la compréhension et le suivi du droit du travail et de la prévoyance sociale de la République de Côte d’Ivoire.*

---

## 1. Présentation & Mission

**Socialeg** est une infrastructure documentaire professionnelle consacrée exclusivement au droit social de la **République de Côte d'Ivoire**. Inspirée des fonctionnalités documentaires de Légifrance pour sa rigueur et sa structure, elle propose une ergonomie contemporaine adaptée aux réalités ivoiriennes (consultation mobile rapide, accessibilité WCAG 2.2 AA, maillage éditorial riche).

Socialeg ne se présente pas comme un service étatique et garantit la neutralité et la traçabilité de ses sources officielles (Journal Officiel de Côte d'Ivoire - JORCI, CNPS, CNAM, Cour de Cassation, OIT).

---

## 2. Direction Artistique & Système de Design

Conformément à la charte institutionnelle validée, Socialeg bannit formellement les clichés d'interfaces d'IA (dégradés violets/bleus, effets de glow, glassmorphism, bento grids gadget, chatbots invasifs).

### Palette Chromatique Officielle
- **Institutionnel** : `#173F35` (Vert profond d'autorité)
- **Secondaire** : `#315B4C` (Vert forêt atténué)
- **Ivoire** : `#F8F7F2` (Fond de confort de lecture longue durée)
- **Blanc** : `#FFFFFF` (Conteneurs de lecture et cartes)
- **Noir encre** : `#202522` (Texte normatif principal, contraste maximal)
- **Gris secondaire** : `#66706A` (Métadonnées et références)
- **Bordures** : `#DDE1DC` (Filets séparateurs fins 1px)
- **Ocre discret** : `#B67D42` (Accents éditoriaux et indicateurs)

### Typographie
- **Titres et lecture des articles de loi** : `Source Serif 4`
- **Navigation, formulaires et métadonnées** : `Source Sans 3`

---

## 3. Architecture Technique

- **Frontend** : Next.js 16+ (App Router) avec React 19, TypeScript en mode strict.
- **Styling** : Tokens CSS documentaires personnalisés et utilitaires institutionnels.
- **Base de données & ORM** : PostgreSQL + Prisma ORM (schéma relationnel complet dans `prisma/schema.prisma`).
- **Moteur de recherche** : Moteur de recherche plein texte pondéré avec boosting exact des numéros d'articles (`Art. 15.8`, `L. 14`, etc.), gestion des variantes et surlignage d'extraits pertinents.
- **Cycle éditorial** : `Brouillon` → `Importé` → `En vérification` → `Validé` → `Publié` → `Archivé`.

---

## 4. Corpus Juridique Authentique Initial

1. **Code du travail (Loi n° 2015-532 du 20 juillet 2015)** :
   - Définition du travailleur (Art. 2)
   - Contrat de travail (Art. 14.1)
   - Contrat à durée déterminée et plafond légal de 2 ans / 2 renouvellements (Art. 15.1, Art. 15.8)
   - Contrat à durée indéterminée et lettre d'embauche (Art. 16.1)
   - Préavis écrit et jours d'absence pour recherche d'emploi (Art. 18.2)
   - Licenciement économique et saisine préalable obligatoire de l'Inspection du Travail (Art. 18.15)
   - Durée légale de 40 heures hebdomadaires (Art. 21.1)
   - Congés payés de 2,2 jours ouvrables par mois (Art. 25.1)
2. **Code de prévoyance sociale (Loi n° 99-477 modifiée)** :
   - Immatriculation obligatoire des salariés sous huitaine à la CNPS (Art. 12)
   - Prestations de maternité et indemnités journalières de 14 semaines (Art. 35)
3. **Convention Collective Interprofessionnelle du 20 juillet 1977 modifiée** :
   - Classification catégorielle, salaires minima, préavis conventionnel.
4. **Jurisprudence sociale de la Cour de Cassation de Côte d'Ivoire** :
   - Arrêt n° 142/2022 (Nullité du licenciement économique sans conciliation préalable).
   - Arrêt n° 89/2021 (Requalification automatique de CDD successifs en CDI).
5. **Normes internationales de l'OIT ratifiées par la Côte d'Ivoire** :
   - Conventions C087, C098, C138 avec dates de ratification et entrée en vigueur.

---

## 5. Endpoints API REST v1

- `GET /api/v1/search?q=...&type=...&status=...` : Recherche plein texte pondérée.
- `GET /api/v1/codes` : Liste des codes juridiques consolidés.
- `GET /api/v1/documents` : Liste de l'ensemble des documents juridiques.
- `GET /api/v1/documents/:id` : Détail d'un document ou code par son id ou slug.
- `GET /api/v1/documents/:id/structure` : Sommaire arborescent (Livre, Titre, Chapitre, Section).
- `GET /api/v1/articles/:id` : Fiche permanente d'un article et son historique de versions.
- `GET /api/v1/jurisprudence` : Recueil de jurisprudence sociale ivoirienne.
- `GET /api/v1/collective-agreements` : Conventions collectives applicables.
- `GET /api/v1/topics` : Dossiers thématiques de l'encyclopédie.
- `GET /api/v1/sources` : Registre des sources institutionnelles officielles.
- `POST /api/v1/bookmarks` : Enregistrement d'un favori personnel.
- `POST /api/v1/error-reports` : Signalement d'une coquille ou erreur matérielle.

---

## 6. Démarrage & Tests

### Installation
```bash
npm install
```

### Lancer la suite de tests automatisés
```bash
npm test
```
*Vérifie 7 assertions d'intégrité juridique, recherche d'articles et conformité des corpus.*

### Lancer le serveur de développement
```bash
npm run dev
```
Accès local sur : `http://localhost:3000`

### Compiler pour la production
```bash
npm run build
```
