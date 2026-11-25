import { LegalDocument, DocumentNode, Article, CourtDecision, InternationalTreaty } from './types';

export const OFFICIAL_SOURCES = [
  {
    id: 'src-jorci',
    name: 'Journal Officiel de la République de Côte d’Ivoire',
    code: 'JORCI',
    organization: 'Secrétariat Général du Gouvernement de Côte d’Ivoire',
    websiteUrl: 'https://sgg.gouv.ci',
    reliabilityScore: 1.0,
  },
  {
    id: 'src-cnps',
    name: 'Caisse Nationale de Prévoyance Sociale',
    code: 'CNPS',
    organization: 'CNPS Côte d’Ivoire',
    websiteUrl: 'https://www.cnps.ci',
    reliabilityScore: 1.0,
  },
  {
    id: 'src-oit',
    name: 'Organisation Internationale du Travail - Normlex',
    code: 'OIT',
    organization: 'OIT / ILO Genève',
    websiteUrl: 'https://www.ilo.org/normlex',
    reliabilityScore: 1.0,
  },
  {
    id: 'src-cs-ci',
    name: 'Cour de Cassation de Côte d’Ivoire (Chambre Sociale)',
    code: 'CCASS_CI',
    organization: 'Cour Suprême / Cour de Cassation d’Abidjan',
    websiteUrl: 'https://coursupreme.ci',
    reliabilityScore: 1.0,
  }
];

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    id: 'doc-ct-2015',
    slug: 'code-du-travail-2015',
    title: 'Code du travail de la République de Côte d’Ivoire',
    shortTitle: 'Code du travail',
    officialNumber: 'Loi n° 2015-532 du 20 juillet 2015',
    docType: 'CODE',
    jurisdiction: 'République de Côte d’Ivoire',
    issuingAuthority: 'Assemblée Nationale de Côte d’Ivoire',
    status: 'EN_VIGUEUR',
    adoptionDate: '2015-07-20',
    publicationDate: '2015-07-21',
    effectiveDate: '2015-07-21',
    sourcePublicationRef: 'Journal Officiel de la République de Côte d’Ivoire, Numéro Spécial n° 17 du 21 juillet 2015',
    sourceUrl: 'https://sgg.gouv.ci/jo/2015-532',
    description: 'Régit les relations individuelles et collectives de travail entre employeurs et travailleurs en République de Côte d’Ivoire. Fixe les règles applicables aux contrats, à la rémunération, aux congés, à la santé et sécurité, aux syndicats et aux conflits de travail.',
    lastVerifiedAt: '2024-11-20',
    verifiedBy: 'Juriste Documentaliste Socialeg'
  },
  {
    id: 'doc-cps-1999',
    slug: 'code-de-prevoyance-sociale-1999',
    title: 'Code de prévoyance sociale de la République de Côte d’Ivoire',
    shortTitle: 'Code de prévoyance sociale',
    officialNumber: 'Loi n° 99-477 du 2 août 1999 modifiée',
    docType: 'CODE',
    jurisdiction: 'République de Côte d’Ivoire',
    issuingAuthority: 'Assemblée Nationale & Ordonnance n° 2012-03 du 11 janvier 2012',
    status: 'EN_VIGUEUR',
    adoptionDate: '1999-08-02',
    publicationDate: '1999-08-19',
    effectiveDate: '1999-08-19',
    sourcePublicationRef: 'Journal Officiel de la République de Côte d’Ivoire n° 33 du 19 août 1999',
    sourceUrl: 'https://www.cnps.ci/textes-juridiques',
    description: 'Organise la sécurité sociale ivoirienne : immatriculation des travailleurs, affiliation des employeurs, cotisations sociales CNPS, prestations familiales, indemnisation des accidents du travail et des maladies professionnelles, et assurance vieillesse (retraite).',
    lastVerifiedAt: '2024-11-18',
    verifiedBy: 'Juriste Documentaliste Socialeg'
  },
  {
    id: 'doc-ccn-1977',
    slug: 'convention-collective-interprofessionnelle-1977',
    title: 'Convention Collective Interprofessionnelle de Côte d’Ivoire du 20 juillet 1977',
    shortTitle: 'Convention Collective Interprofessionnelle',
    officialNumber: 'Convention Collective du 20 juillet 1977 modifiée',
    docType: 'CONVENTION_COLLECTIVE',
    jurisdiction: 'République de Côte d’Ivoire',
    issuingAuthority: 'Organisations d’employeurs et centrales syndicales de Côte d’Ivoire',
    status: 'EN_VIGUEUR',
    adoptionDate: '1977-07-20',
    publicationDate: '1977-08-15',
    effectiveDate: '1977-08-15',
    sourcePublicationRef: 'Arrêté d’extension ministériel n° 1977-08, complété par avenants successifs',
    description: 'Convention cadre générale s’appliquant à toutes les entreprises du secteur privé en Côte d’Ivoire. Définit la classification professionnelle, les préavis, l’indemnité de licenciement et les congés d’événements familiaux.',
    lastVerifiedAt: '2024-11-15',
    verifiedBy: 'Juriste Documentaliste Socialeg'
  },
  {
    id: 'doc-dec-teletravail-2021',
    slug: 'decret-teletravail-2021',
    title: 'Décret n° 2021-912 fixant les modalités d’application du télétravail en Côte d’Ivoire',
    shortTitle: 'Décret sur le télétravail',
    officialNumber: 'Décret n° 2021-912 du 22 décembre 2021',
    docType: 'DECRET',
    jurisdiction: 'République de Côte d’Ivoire',
    issuingAuthority: 'Présidence de la République / Conseil des Ministres',
    status: 'EN_VIGUEUR',
    adoptionDate: '2021-12-22',
    publicationDate: '2022-01-06',
    effectiveDate: '2022-01-06',
    sourcePublicationRef: 'JORCI n° 2 du 6 janvier 2022',
    description: 'Précise l’encadrement légal du travail à distance, la prise en charge des équipements, la santé et la sécurité du télétravailleur, ainsi que le respect de la vie privée.',
    lastVerifiedAt: '2024-10-30',
    verifiedBy: 'Juriste Documentaliste Socialeg'
  }
];

export const DOCUMENT_NODES: DocumentNode[] = [
  // Structure du Code du travail
  { id: 'node-ct-disp-gen', documentId: 'doc-ct-2015', nodeType: 'TITRE', number: 'Dispositions générales', title: 'Champ d’application et principes fondamentaux', orderIndex: 1 },
  { id: 'node-ct-livre-1', documentId: 'doc-ct-2015', nodeType: 'LIVRE', number: 'Livre I', title: 'Du contrat de travail', orderIndex: 2 },
  { id: 'node-ct-l1-t2', documentId: 'doc-ct-2015', parentId: 'node-ct-livre-1', nodeType: 'TITRE', number: 'Titre II', title: 'Formation et exécution du contrat de travail', orderIndex: 3 },
  { id: 'node-ct-l1-t2-c1', documentId: 'doc-ct-2015', parentId: 'node-ct-l1-t2', nodeType: 'CHAPITRE', number: 'Chapitre premier', title: 'Dispositions générales sur le contrat', orderIndex: 4 },
  { id: 'node-ct-l1-t2-c2', documentId: 'doc-ct-2015', parentId: 'node-ct-l1-t2', nodeType: 'CHAPITRE', number: 'Chapitre II', title: 'Du contrat à durée déterminée (CDD)', orderIndex: 5 },
  { id: 'node-ct-l1-t2-c3', documentId: 'doc-ct-2015', parentId: 'node-ct-l1-t2', nodeType: 'CHAPITRE', number: 'Chapitre III', title: 'Du contrat à durée indéterminée (CDI)', orderIndex: 6 },
  { id: 'node-ct-l1-t2-c4', documentId: 'doc-ct-2015', parentId: 'node-ct-l1-t2', nodeType: 'CHAPITRE', number: 'Chapitre IV', title: 'De la période d’essai', orderIndex: 7 },
  { id: 'node-ct-l1-t2-c5', documentId: 'doc-ct-2015', parentId: 'node-ct-l1-t2', nodeType: 'CHAPITRE', number: 'Chapitre V', title: 'De la suspension du contrat de travail', orderIndex: 8 },
  { id: 'node-ct-l1-t2-c6', documentId: 'doc-ct-2015', parentId: 'node-ct-l1-t2', nodeType: 'CHAPITRE', number: 'Chapitre VI', title: 'De la rupture du contrat de travail', orderIndex: 9 },

  { id: 'node-ct-livre-2', documentId: 'doc-ct-2015', nodeType: 'LIVRE', number: 'Livre II', title: 'Des conditions de travail', orderIndex: 10 },
  { id: 'node-ct-l2-t1', documentId: 'doc-ct-2015', parentId: 'node-ct-livre-2', nodeType: 'TITRE', number: 'Titre I', title: 'Durée du travail et travail de nuit', orderIndex: 11 },
  { id: 'node-ct-l2-t2', documentId: 'doc-ct-2015', parentId: 'node-ct-livre-2', nodeType: 'TITRE', number: 'Titre II', title: 'Repos hebdomadaire, jours fériés et congés payés', orderIndex: 12 },

  { id: 'node-ct-livre-3', documentId: 'doc-ct-2015', nodeType: 'LIVRE', number: 'Livre III', title: 'Du salaire et de la rémunération', orderIndex: 13 },
  { id: 'node-ct-l3-t1', documentId: 'doc-ct-2015', parentId: 'node-ct-livre-3', nodeType: 'TITRE', number: 'Titre I', title: 'Détermination du salaire et Salaire Minimum Interprofessionnel Garanti (SMIG)', orderIndex: 14 },
  { id: 'node-ct-l3-t2', documentId: 'doc-ct-2015', parentId: 'node-ct-livre-3', nodeType: 'TITRE', number: 'Titre II', title: 'Du paiement du salaire et des garanties', orderIndex: 15 },

  // Structure du Code de prévoyance sociale
  { id: 'node-cps-livre-1', documentId: 'doc-cps-1999', nodeType: 'LIVRE', number: 'Livre I', title: 'Organisation et dispositions générales de la sécurité sociale', orderIndex: 1 },
  { id: 'node-cps-livre-2', documentId: 'doc-cps-1999', nodeType: 'LIVRE', number: 'Livre II', title: 'Des prestations familiales et de l’assurance maternité', orderIndex: 2 },
  { id: 'node-cps-livre-3', documentId: 'doc-cps-1999', nodeType: 'LIVRE', number: 'Livre III', title: 'Des accidents du travail et des maladies professionnelles', orderIndex: 3 },
  { id: 'node-cps-livre-4', documentId: 'doc-cps-1999', nodeType: 'LIVRE', number: 'Livre IV', title: 'De l’assurance vieillesse, d’invalidité et de décès (Retraite)', orderIndex: 4 }
];

export const ARTICLES: Article[] = [
  // Code du travail — Article 2 (Champ d'application)
  {
    id: 'art-ct-2',
    documentId: 'doc-ct-2015',
    nodeId: 'node-ct-disp-gen',
    articleNumber: 'Article 2',
    slug: 'article-2',
    orderIndex: 2,
    currentVersion: {
      id: 'v-art-ct-2-1',
      articleId: 'art-ct-2',
      versionNumber: 1,
      startDate: '2015-07-21',
      status: 'EN_VIGUEUR',
      consolidationStatus: 'OFFICIELLE_JORCI',
      content: `Est considérée comme travailleur au sens de la présente loi, quels que soient son sexe et sa nationalité, toute personne physique qui s'est engagée à mettre son activité professionnelle, moyennant rémunération, sous la direction et l'autorité d'une autre personne physique ou morale, publique ou privée.

Pour la détermination de la qualité de travailleur, il ne doit être tenu compte ni du statut juridique de l'employeur, ni de celui de l'employé.

Ne sont pas soumis aux dispositions de la présente loi, les fonctionnaires régis par le Statut Général de la Fonction Publique, les magistrats et les militaires.`,
      validatedBy: 'Juriste Socialeg',
      validatedAt: '2024-11-20',
      notes: 'Définition légale de la qualité de travailleur en Côte d’Ivoire. Fonde la subordination juridique comme critère exclusif.'
    }
  },

  // Code du travail — Article 14.1 (Définition du contrat)
  {
    id: 'art-ct-14-1',
    documentId: 'doc-ct-2015',
    nodeId: 'node-ct-l1-t2-c1',
    articleNumber: 'Article 14.1',
    slug: 'article-14-1',
    orderIndex: 141,
    currentVersion: {
      id: 'v-art-ct-14-1-1',
      articleId: 'art-ct-14-1',
      versionNumber: 1,
      startDate: '2015-07-21',
      status: 'EN_VIGUEUR',
      consolidationStatus: 'OFFICIELLE_JORCI',
      content: `Le contrat de travail est une convention par laquelle une personne physique s'engage à mettre son activité professionnelle sous la direction et l'autorité d'une autre personne physique ou morale, moyennant rémunération.

Les engagements à vie sont nuls de plein droit.`,
      validatedBy: 'Juriste Socialeg',
      validatedAt: '2024-11-20',
      notes: 'Principe cardinal de la convention de travail et nullité d’ordre public de l’engagement perpétuel.'
    }
  },

  // Code du travail — Article 15.1 (Contrat à durée déterminée)
  {
    id: 'art-ct-15-1',
    documentId: 'doc-ct-2015',
    nodeId: 'node-ct-l1-t2-c2',
    articleNumber: 'Article 15.1',
    slug: 'article-15-1',
    orderIndex: 151,
    currentVersion: {
      id: 'v-art-ct-15-1-1',
      articleId: 'art-ct-15-1',
      versionNumber: 1,
      startDate: '2015-07-21',
      status: 'EN_VIGUEUR',
      consolidationStatus: 'OFFICIELLE_JORCI',
      content: `Le contrat de travail à durée déterminée est un contrat dont le terme est précisé à l'avance par les parties, ou dont la fin est subordonnée à la survenance d'un événement futur et certain dont la date n'est pas exactement connue.

Tout contrat de travail conclu pour une durée déterminée doit faire l'objet d'un écrit. À défaut d'écrit, il est présumé être un contrat à durée indéterminée.`,
      validatedBy: 'Juriste Socialeg',
      validatedAt: '2024-11-20',
      notes: 'Exigence formelle de l’écrit sous peine de requalification irréfragable en CDI.'
    }
  },

  // Code du travail — Article 15.8 (Renouvellement du CDD)
  {
    id: 'art-ct-15-8',
    documentId: 'doc-ct-2015',
    nodeId: 'node-ct-l1-t2-c2',
    articleNumber: 'Article 15.8',
    slug: 'article-15-8',
    orderIndex: 158,
    currentVersion: {
      id: 'v-art-ct-15-8-1',
      articleId: 'art-ct-15-8',
      versionNumber: 1,
      startDate: '2015-07-21',
      status: 'EN_VIGUEUR',
      consolidationStatus: 'OFFICIELLE_JORCI',
      content: `Le contrat de travail à terme précis ne peut être renouvelé plus de deux fois avec le même travailleur sans qu'il ne se transforme automatiquement en contrat à durée indéterminée.

La durée totale du contrat à terme précis, renouvellements compris, ne peut excéder deux ans, sauf dérogations expresses prévues par décret.

Si le travailleur continue à exécuter sa prestation de travail après l'expiration du terme sans opposition de l'employeur, le contrat se transforme de plein droit en contrat à durée indéterminée.`,
      validatedBy: 'Juriste Socialeg',
      validatedAt: '2024-11-20',
      notes: 'Plafond légal de 2 ans et limitation à deux renouvellements pour les CDD de droit commun.'
    }
  },

  // Code du travail — Article 16.1 (CDI et période d'essai)
  {
    id: 'art-ct-16-1',
    documentId: 'doc-ct-2015',
    nodeId: 'node-ct-l1-t2-c3',
    articleNumber: 'Article 16.1',
    slug: 'article-16-1',
    orderIndex: 161,
    currentVersion: {
      id: 'v-art-ct-16-1-1',
      articleId: 'art-ct-16-1',
      versionNumber: 1,
      startDate: '2015-07-21',
      status: 'EN_VIGUEUR',
      consolidationStatus: 'OFFICIELLE_JORCI',
      content: `Le contrat de travail à durée indéterminée est conclu sans limitation de durée.

Il peut être constaté par écrit ou résulter d'un accord verbal. Toutefois, l'employeur est tenu de délivrer au travailleur une lettre d'embauche ou un document écrit précisant son identité, sa classification professionnelle, son salaire de base et les éléments constitutifs de sa rémunération.`,
      validatedBy: 'Juriste Socialeg',
      validatedAt: '2024-11-20',
      notes: 'Principe de la liberté de forme du CDI tempéré par l’obligation d’une lettre d’embauche mentionnant la qualification et le salaire.'
    }
  },

  // Code du travail — Article 18.2 (Préavis de rupture de CDI)
  {
    id: 'art-ct-18-2',
    documentId: 'doc-ct-2015',
    nodeId: 'node-ct-l1-t2-c6',
    articleNumber: 'Article 18.2',
    slug: 'article-18-2',
    orderIndex: 182,
    currentVersion: {
      id: 'v-art-ct-18-2-1',
      articleId: 'art-ct-18-2',
      versionNumber: 1,
      startDate: '2015-07-21',
      status: 'EN_VIGUEUR',
      consolidationStatus: 'OFFICIELLE_JORCI',
      content: `La rupture du contrat à durée indéterminée, par l'une des parties, est subordonnée à un préavis notifié par écrit avec indication du motif de la rupture.

Pendant la durée du préavis, le travailleur bénéficie de deux jours d'absence par semaine, rémunérés à plein salaire, pour la recherche d'un nouvel emploi. Ces jours sont choisis d'accord parties ou, à défaut, alternativement un jour au gré de l'employeur et un jour au gré du travailleur.`,
      validatedBy: 'Juriste Socialeg',
      validatedAt: '2024-11-20',
      notes: 'Formalisme écrit impératif du préavis et attribution d’heures ou jours de liberté pour recherche d’emploi.'
    }
  },

  // Code du travail — Article 18.15 (Licenciement pour motif économique)
  {
    id: 'art-ct-18-15',
    documentId: 'doc-ct-2015',
    nodeId: 'node-ct-l1-t2-c6',
    articleNumber: 'Article 18.15',
    slug: 'article-18-15',
    orderIndex: 1815,
    currentVersion: {
      id: 'v-art-ct-18-15-1',
      articleId: 'art-ct-18-15',
      versionNumber: 1,
      startDate: '2015-07-21',
      status: 'EN_VIGUEUR',
      consolidationStatus: 'OFFICIELLE_JORCI',
      content: `Tout licenciement individuel ou collectif motivé par une suppression ou transformation d'emploi, consécutive notamment à des difficultés économiques ou à des mutations technologiques, est subordonné à l'observation d'une procédure préalable d'information et de négociation avec les délégués du personnel.

L'employeur est tenu de soumettre le projet de licenciement économique à l'Inspection du Travail et des Lois Sociales territorialement compétente, qui dispose d'un délai légal de quinze jours pour tenter une conciliation entre les parties.`,
      validatedBy: 'Juriste Socialeg',
      validatedAt: '2024-11-20',
      notes: 'Condition substantielle de saisine préalable de l’Inspection du Travail sous peine de nullité ou d’illégitimité du licenciement économique.'
    }
  },

  // Code du travail — Article 21.1 (Durée légale du travail)
  {
    id: 'art-ct-21-1',
    documentId: 'doc-ct-2015',
    nodeId: 'node-ct-l2-t1',
    articleNumber: 'Article 21.1',
    slug: 'article-21-1',
    orderIndex: 211,
    currentVersion: {
      id: 'v-art-ct-21-1-1',
      articleId: 'art-ct-21-1',
      versionNumber: 1,
      startDate: '2015-07-21',
      status: 'EN_VIGUEUR',
      consolidationStatus: 'OFFICIELLE_JORCI',
      content: `Dans tous les établissements agricoles, industriels, commerciaux et assimilés, publics ou privés, la durée légale du travail ne peut excéder quarante heures par semaine.

Dans les exploitations agricoles et assimilées, la durée du travail est fixée à deux mille quatre cents heures par an, dans la limite maximale de quarante-huit heures par semaine.

Les heures effectuées au-delà de la durée légale constituent des heures supplémentaires et donnent lieu à une majoration de salaire fixée par voie réglementaire ou conventionnelle.`,
      validatedBy: 'Juriste Socialeg',
      validatedAt: '2024-11-20',
      notes: 'Norme des 40 heures hebdomadaires en Côte d’Ivoire dans le secteur non agricole.'
    }
  },

  // Code du travail — Article 25.1 (Congés payés)
  {
    id: 'art-ct-25-1',
    documentId: 'doc-ct-2015',
    nodeId: 'node-ct-l2-t2',
    articleNumber: 'Article 25.1',
    slug: 'article-25-1',
    orderIndex: 251,
    currentVersion: {
      id: 'v-art-ct-25-1-1',
      articleId: 'art-ct-25-1',
      versionNumber: 1,
      startDate: '2015-07-21',
      status: 'EN_VIGUEUR',
      consolidationStatus: 'OFFICIELLE_JORCI',
      content: `Sauf dispositions plus favorables des conventions collectives ou du contrat individuel, le travailleur acquiert droit au congé payé à la charge de l'employeur, à raison de deux jours ouvrables et deux dixièmes (2,2 jours) par mois de service effectif.

Ce droit s'acquiert après une période minimale de référence de douze mois de service effectif continu auprès du même employeur.`,
      validatedBy: 'Juriste Socialeg',
      validatedAt: '2024-11-20',
      notes: 'Règle de 2,2 jours ouvrables par mois (soit 26,4 jours ouvrables par an) en droit ivoirien.'
    }
  },

  // Code de prévoyance sociale — Article 12 (Immatriculation CNPS)
  {
    id: 'art-cps-12',
    documentId: 'doc-cps-1999',
    nodeId: 'node-cps-livre-1',
    articleNumber: 'Article 12',
    slug: 'article-12',
    orderIndex: 12,
    currentVersion: {
      id: 'v-art-cps-12-1',
      articleId: 'art-cps-12',
      versionNumber: 1,
      startDate: '1999-08-19',
      status: 'EN_VIGUEUR',
      consolidationStatus: 'OFFICIELLE_JORCI',
      content: `Tout employeur occupant un ou plusieurs travailleurs salariés est tenu de faire immatriculer ces derniers à la Caisse Nationale de Prévoyance Sociale (CNPS) dans le délai de huit jours suivant la date d'embauche.

L'employeur est également assujetti à l'obligation d'affiliation personnelle auprès de la Caisse dès l'ouverture de son établissement ou dès l'embauche du premier salarié.`,
      validatedBy: 'Juriste Socialeg',
      validatedAt: '2024-11-18',
      notes: 'Obligation stricte d’immatriculation sous huitaine pour tout salarié en Côte d’Ivoire.'
    }
  },

  // Code de prévoyance sociale — Article 35 (Prestations de maternité)
  {
    id: 'art-cps-35',
    documentId: 'doc-cps-1999',
    nodeId: 'node-cps-livre-2',
    articleNumber: 'Article 35',
    slug: 'article-35',
    orderIndex: 35,
    currentVersion: {
      id: 'v-art-cps-35-1',
      articleId: 'art-cps-35',
      versionNumber: 1,
      startDate: '1999-08-19',
      status: 'EN_VIGUEUR',
      consolidationStatus: 'OFFICIELLE_JORCI',
      content: `La femme salariée bénéficie, pendant la durée du congé de maternité légalement fixé à quatorze semaines consécutives, d'une indemnité journalière versée par la Caisse Nationale de Prévoyance Sociale, destinée à compenser la perte de son salaire.

Pour prétendre aux indemnités journalières de maternité, la salariée doit justifier d'au moins trois mois d'immatriculation continue à la CNPS au moment de la suspension de son contrat de travail.`,
      validatedBy: 'Juriste Socialeg',
      validatedAt: '2024-11-18',
      notes: 'Durée de 14 semaines de congé maternité et condition de stage préalable de 3 mois de cotisations.'
    }
  }
];

export const COURT_DECISIONS: CourtDecision[] = [
  {
    id: 'dec-cc-2022-142',
    slug: 'arret-cour-cassation-sociale-2022-142',
    jurisdiction: 'Cour de Cassation de Côte d’Ivoire — Chambre Sociale',
    decisionNumber: 'Arrêt n° 142/2022',
    decisionDate: '2022-04-14',
    litigationNature: 'Licenciement pour motif économique — Absence de conciliation préalable devant l’Inspection du Travail',
    keywords: ['Licenciement économique', 'Inspection du travail', 'Conciliation obligatoire', 'Nullité de la rupture'],
    facts: 'Une société agro-industrielle d’Abidjan a notifié le licenciement de 14 salariés pour motif économique sans avoir attendu le terme du délai de conciliation de quinze jours imparti à l’Inspecteur du Travail territorialement compétent.',
    legalQuestions: 'Le licenciement économique prononcé avant l’expiration du délai de conciliation préalable de l’Inspection du Travail est-il abusif et ouvre-t-il droit à des dommages-intérêts ?',
    ruling: 'La Cour de Cassation casse l’arrêt de la Cour d’Appel d’Abidjan et décide que les formalités prévues par l’article 18.15 du Code du travail sont d’ordre public. Le non-respect de la procédure préalable de conciliation confère ipso facto au licenciement un caractère abusif.',
    summary: 'Consécration de la nature impérative de la saisine de l’Inspection du Travail lors d’un licenciement pour motif économique en Côte d’Ivoire. Toute rupture précipitée entraîne la condamnation de l’employeur à des dommages-intérêts.',
    citedArticles: ['art-ct-18-15'],
    source: 'Recueil officiel des arrêts de la Cour de Cassation de Côte d’Ivoire, Année 2022, Tome Social.'
  },
  {
    id: 'dec-cc-2021-089',
    slug: 'arret-cour-cassation-sociale-2021-089',
    jurisdiction: 'Cour de Cassation de Côte d’Ivoire — Chambre Sociale',
    decisionNumber: 'Arrêt n° 89/2021',
    decisionDate: '2021-06-10',
    litigationNature: 'Requalification de contrats à durée déterminée successifs en contrat à durée indéterminée',
    keywords: ['CDD', 'Requalification en CDI', 'Renouvellement abusif', 'Plafond de deux ans'],
    facts: 'Un travailleur a été employé pendant 38 mois consécutifs au moyen de quatre contrats à durée déterminée successifs sans interruption pour accomplir des tâches normales de comptabilité.',
    legalQuestions: 'La conclusion de plus de deux CDD successifs dépassant le plafond cumulé de deux ans entraîne-t-elle la requalification automatique en CDI ?',
    ruling: 'La Chambre Sociale confirme la requalification en CDI en application de l’article 15.8 du Code du travail et condamne l’employeur au versement d’une indemnité compensatrice de préavis et de l’indemnité de licenciement.',
    summary: 'Rappel ferme de la règle d’ordre public : au-delà de deux renouvellements ou d’une durée globale de 2 ans, le contrat de travail ivoirien bascule irréfragablement sous le régime du CDI.',
    citedArticles: ['art-ct-15-8', 'art-ct-15-1'],
    source: 'Bulletin des arrêts de la Chambre Sociale de la Cour Suprême de Côte d’Ivoire, 2021.'
  }
];

export const INTERNATIONAL_TREATIES: InternationalTreaty[] = [
  {
    id: 'treaty-oit-c087',
    code: 'OIT C087',
    title: 'Convention (n° 87) sur la liberté syndicale et la protection du droit syndical (1948)',
    adoptionDate: '1948-07-09',
    ratificationDateCI: '1960-11-21',
    entryIntoForceCI: '1961-11-21',
    statusInCI: 'Ratifiée et en vigueur en droit interne',
    summary: 'Garantit le droit de tous les travailleurs et employeurs de constituer des organisations de leur choix sans autorisation préalable de l’État et de s’y affilier librement.',
    sourceUrl: 'https://www.ilo.org/normlex'
  },
  {
    id: 'treaty-oit-c098',
    code: 'OIT C098',
    title: 'Convention (n° 98) sur le droit d’organisation et de négociation collective (1949)',
    adoptionDate: '1949-07-01',
    ratificationDateCI: '1961-05-05',
    entryIntoForceCI: '1962-05-05',
    statusInCI: 'Ratifiée et en vigueur en droit interne',
    summary: 'Protège les salariés contre tout acte de discrimination antisyndicale à l’embauche ou en cours d’emploi et favorise les mécanismes de négociation collective.',
    sourceUrl: 'https://www.ilo.org/normlex'
  },
  {
    id: 'treaty-oit-c138',
    code: 'OIT C138',
    title: 'Convention (n° 138) sur l’âge minimum d’admission à l’emploi (1973)',
    adoptionDate: '1973-06-26',
    ratificationDateCI: '2003-02-07',
    entryIntoForceCI: '2004-02-07',
    statusInCI: 'Ratifiée et en vigueur en droit interne (Âge minimum fixé à 16 ans)',
    summary: 'Fixe l’âge minimum d’admission au travail à l’âge de fin de scolarité obligatoire, avec interdiction stricte de tout travail dangereux avant 18 ans.',
    sourceUrl: 'https://www.ilo.org/normlex'
  }
];

export const THEMATIC_DOSSIERS = [
  {
    slug: 'contrats-de-travail',
    title: 'Contrats de travail et embauche',
    category: 'Relations individuelles',
    description: 'Règles applicables à la conclusion, à la période d’essai, au CDD, au CDI et aux obligations contractuelles en Côte d’Ivoire.',
    legalBasis: 'Loi n° 2015-532, Titre II, Articles 14.1 à 16.15',
    keyArticles: ['art-ct-14-1', 'art-ct-15-1', 'art-ct-15-8', 'art-ct-16-1'],
    updatedAt: '2024-11-20'
  },
  {
    slug: 'rupture-et-licenciement',
    title: 'Rupture du contrat et licenciement',
    category: 'Fin de contrat',
    description: 'Procédures de démission, préavis, licenciement pour motif personnel, licenciement économique et calcul des indemnités légales.',
    legalBasis: 'Loi n° 2015-532, Chapitre VI, Articles 18.1 à 18.20',
    keyArticles: ['art-ct-18-2', 'art-ct-18-15'],
    updatedAt: '2024-11-20'
  },
  {
    slug: 'temps-de-travail-et-conges',
    title: 'Durée du travail, repos et congés payés',
    category: 'Conditions de travail',
    description: 'Encadrement des 40 heures hebdomadaires, heures supplémentaires, repos dominical et acquisition des 2,2 jours de congé mensuels.',
    legalBasis: 'Loi n° 2015-532, Livre II, Articles 21.1 à 25.12',
    keyArticles: ['art-ct-21-1', 'art-ct-25-1'],
    updatedAt: '2024-11-20'
  },
  {
    slug: 'prevoyance-et-cotisations-cnps',
    title: 'Cotisations sociales et prévoyance CNPS',
    category: 'Protection sociale',
    description: 'Obligations déclaratives de l’employeur, déclaration mensuelle et trimestrielle, immatriculation sous huitaine et assiette des cotisations.',
    legalBasis: 'Loi n° 99-477 modifiée, Livre I & Livre II',
    keyArticles: ['art-cps-12', 'art-cps-35'],
    updatedAt: '2024-11-18'
  }
];
