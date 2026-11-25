export type DocumentType =
  | 'CODE'
  | 'LOI'
  | 'ORDONNANCE'
  | 'DECRET'
  | 'ARRETE'
  | 'CIRCULAIRE'
  | 'CONVENTION_COLLECTIVE'
  | 'ACCORD_ETABLISSEMENT'
  | 'TRAITE_OIT';

export type LegalStatus =
  | 'EN_VIGUEUR'
  | 'MODIFIE'
  | 'ABROGE'
  | 'PARTIELLEMENT_ABROGE'
  | 'ENTREE_EN_VIGUEUR_DIFFIREE'
  | 'A_VERIFIER';

export type ConsolidationStatus =
  | 'OFFICIELLE_JORCI'
  | 'CONSOLIDEE_SOCIALEG'
  | 'NON_CONSOLIDEE';

export type NodeType =
  | 'PARTIE'
  | 'LIVRE'
  | 'TITRE'
  | 'CHAPITRE'
  | 'SECTION'
  | 'SOUS_SECTION';

export interface OfficialSource {
  id: string;
  name: string;
  code: string;
  organization: string;
  websiteUrl?: string;
  reliabilityScore: number;
}

export interface LegalDocument {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  officialNumber: string;
  docType: DocumentType;
  jurisdiction: string;
  issuingAuthority: string;
  status: LegalStatus;
  adoptionDate: string;
  promulgationDate?: string;
  publicationDate: string;
  effectiveDate: string;
  sourcePublicationRef: string;
  sourceUrl?: string;
  description: string;
  lastVerifiedAt: string;
  verifiedBy: string;
}

export interface DocumentNode {
  id: string;
  documentId: string;
  parentId?: string;
  nodeType: NodeType;
  number: string;
  title: string;
  orderIndex: number;
}

export interface ArticleVersion {
  id: string;
  articleId: string;
  versionNumber: number;
  startDate: string;
  endDate?: string;
  status: LegalStatus;
  consolidationStatus: ConsolidationStatus;
  content: string;
  amendmentSource?: string;
  notes?: string;
  validatedBy: string;
  validatedAt: string;
}

export interface Article {
  id: string;
  documentId: string;
  nodeId?: string;
  articleNumber: string;
  slug: string;
  orderIndex: number;
  currentVersion: ArticleVersion;
  history?: ArticleVersion[];
  relatedArticleIds?: string[];
}

export interface CourtDecision {
  id: string;
  slug: string;
  jurisdiction: string;
  decisionNumber: string;
  decisionDate: string;
  litigationNature: string;
  keywords: string[];
  facts: string;
  legalQuestions: string;
  ruling: string;
  summary: string;
  citedArticles: string[];
  source: string;
}

export interface InternationalTreaty {
  id: string;
  code: string;
  title: string;
  adoptionDate: string;
  ratificationDateCI: string;
  entryIntoForceCI: string;
  statusInCI: string;
  summary: string;
  sourceUrl: string;
}
