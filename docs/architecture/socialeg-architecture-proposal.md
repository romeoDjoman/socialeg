# SOC-004 à SOC-006 — Architecture proposée

**Statut :** proposition à valider avant implémentation.  
**Portée :** application Next.js, API backend et schéma de données du MVP ; aucun connecteur ni règle juridique n’est implémenté.

## Architecture frontend

La cible est une application Next.js App Router, avec rendu serveur par défaut et composants clients réservés aux interactions. Le frontend ne porte ni règles de droit ni décisions d’éligibilité.

```text
src/
  app/
    (public)/              # découverte, contenu éditorial, contact
    (auth)/                # identité et récupération d’accès
    (workspace)/
      layout.tsx           # session, contexte actif, autorisations
      employeur/           # vues RH, selon le contexte sélectionné
      salarie/             # vues personnelles, selon le contexte sélectionné
      dossiers/            # composants de parcours partagés
      documents/           # composants de parcours partagés
      compte/              # préférences, rôles, autorisations
    api/                   # façade HTTP/BFF ; sans logique juridique
  components/
    ui/                    # primitives du design system
    layouts/               # cadres de navigation
    features/              # assemblages par domaine
  design-system/           # tokens et documentation
  server/
    modules/               # domaines backend isolés
    policies/              # autorisation, audit, tenant, consentement
```

### Layouts proposés

| Layout | Responsabilité | Protection |
| --- | --- | --- |
| Public | marketing, contenu éditorial, demande de contact | aucune session requise |
| Authentification | connexion et récupération | redirige une session valide |
| Espace de travail | sélection de contexte, navigation, notifications | session + contexte actif |
| Employeur/RH | données de l’organisation active | appartenance et permission explicites |
| Salarié/assuré | données personnelles de l’utilisateur | propriété de la donnée ; partage explicite seulement |
| Opérations | traitement des dossiers affectés | rôle interne/partenaire + affectation |
| Administration | référentiels et audit | rôle administratif strict |

## Backend modulaire

Un monolithe modulaire est recommandé au MVP : il réduit les échanges interservices tout en gardant des frontières adaptées à une future extraction. Les modules communiquent par contrats internes et émettent des événements d’audit.

| Module | Responsabilités | API de proposition |
| --- | --- | --- |
| Identité et accès | session, MFA éventuelle, comptes, rôles, contextes | `/v1/me`, `/v1/contexts`, `/v1/memberships` |
| Organisations | organisations, équipes et délégations | `/v1/organizations`, `/v1/organization-members` |
| Consentements | autorisations de partage, retrait, preuve | `/v1/access-grants` |
| Dossiers | demande, statut, affectation, suivi | `/v1/cases`, `/v1/cases/:id` |
| Documents | métadonnées, versions, accès, fichiers signés | `/v1/documents`, `/v1/documents/:id/download` |
| Catalogue et commerce | offres publiées, commandes, abonnement | `/v1/services`, `/v1/orders`, `/v1/subscriptions` |
| Accompagnement | intervenants, affectations, messages | `/v1/assignments`, `/v1/conversations` |
| Référentiel juridique | sources, contenu, versions, statut de validation | `/v1/legal-sources`, `/v1/legal-content` |
| Audit et notifications | traçabilité, préférences, envoi asynchrone | `/v1/audit-events`, `/v1/notifications` |

Les endpoints liés au commerce ou au contenu juridique sont des contrats potentiels : paiement, abonnement, catalogue de prestations et contenu ne seront activés qu’après choix fournisseur et validation métier.

## Schéma de données conceptuel

```text
User ──< Membership >── Organization
  │           │
  │           └── Role (contextuel)
  ├──< AccessGrant >── DataSubject / ResourceScope
  ├──< Case >──< CaseParticipant >── User | Organization
  │                 ├──< DocumentVersion >── Document
  │                 └──< Assignment >── Practitioner
  ├──< Order >── ServiceOffering
  └──< Subscription >── Plan

LegalSource ──< LegalContentVersion >── ValidationRecord
AuditEvent ──> Actor + Resource + Context
```

### Entités et invariants

| Entité | Données clés | Invariant |
| --- | --- | --- |
| `User` | identité, statut, préférences | identifie une personne utilisatrice, pas un rôle unique |
| `Organization` | nom, statut, paramètres | ne donne aucun accès implicite aux données personnelles d’un salarié |
| `Membership` | utilisateur, organisation, rôle, état | toute action organisationnelle exige une adhésion active |
| `AccessGrant` | demandeur, portée, finalité, durée, preuve | le partage est explicite, révocable et auditable |
| `Case` | demande, contexte, statut, propriétaire | accès limité aux participants, assignés et administrateurs habilités |
| `Document` | propriétaire, classification, rétention | l’URL du fichier est temporaire ; chaque accès est contrôlé |
| `LegalContentVersion` | source, contenu, juridiction, statut | une version non validée ne peut pas être présentée comme une règle certaine |
| `ServiceOffering` | disponibilité, ciblage, statut de publication | aucune offre n’est commandable tant qu’elle n’est pas validée et publiée |
| `AuditEvent` | acteur, action, ressource, contexte, horodatage | immuable ; ne contient que les données nécessaires à la preuve |

## Sécurité et confidentialité par conception

- Clés d’autorisation : `tenant`, rôle, appartenance, portée de dossier et consentement, contrôlés côté serveur à chaque lecture/écriture.
- Toute mutation sensible génère un événement d’audit horodaté et corrélé à son contexte.
- Documents : stockage privé, analyse antivirus et URL signées de courte durée avant exposition.
- Données sensibles : classification, minimisation, chiffrement au repos et en transit, stratégies de conservation à fixer.
- Aucun calcul de cotisation, d’indemnité, de congé ou de prestation n’est ajouté au modèle applicatif sans règle validée, versionnée et testée par un référent compétent.

## État de la maquette d’identité

Les layouts d’authentification et le sélecteur de contexte sont implémentés comme structures d’interface. Le choix de contexte est actuellement conservé localement pour la continuité visuelle, sans session ni accès aux données. Voir [la frontière d’authentification et de contexte](authentication-and-context-boundary.md) avant tout raccordement à un fournisseur d’identité.

## Choix à confirmer avant le premier code applicatif

1. Authentification et modalités de vérification d’identité.
2. Prestataire de paiement/abonnement et devise/flux réellement autorisés.
3. Politique de stockage, de conservation et de suppression documentaire.
4. Gouvernance du contenu juridique et personne habilitée à valider une règle.
5. Liste des prestations commercialisables au lancement.
