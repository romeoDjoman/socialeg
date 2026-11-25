import {
  LEGAL_DOCUMENTS,
  DOCUMENT_NODES,
  ARTICLES,
  COURT_DECISIONS,
  INTERNATIONAL_TREATIES,
  THEMATIC_DOSSIERS,
  OFFICIAL_SOURCES
} from '../db/ivorian-corpus';
import {
  LegalDocument,
  DocumentNode,
  Article,
  CourtDecision,
  InternationalTreaty,
  DocumentType,
  LegalStatus
} from '../db/types';

export interface SearchFilters {
  docType?: DocumentType | 'ALL';
  status?: LegalStatus | 'ALL';
  year?: string;
}

export interface SearchResultItem {
  id: string;
  type: 'ARTICLE' | 'DOCUMENT' | 'DECISION' | 'TREATY';
  title: string;
  reference: string;
  parentDocumentTitle?: string;
  parentDocumentSlug?: string;
  snippet: string;
  matchedTerms: string[];
  status: LegalStatus;
  date: string;
  source: string;
  url: string;
  score: number;
}

export interface SearchResponse {
  query: string;
  total: number;
  results: SearchResultItem[];
  page: number;
  pageSize: number;
}

/**
 * Normalise les chaînes pour la recherche insensible à la casse et aux accents
 */
function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Extrait un extrait pertinent autour du premier terme trouvé
 */
function extractSnippet(content: string, terms: string[], maxLength: number = 220): string {
  const normContent = normalizeText(content);
  let bestIndex = -1;

  for (const term of terms) {
    const idx = normContent.indexOf(term);
    if (idx !== -1 && (bestIndex === -1 || idx < bestIndex)) {
      bestIndex = idx;
    }
  }

  if (bestIndex === -1) {
    return content.length > maxLength ? content.slice(0, maxLength) + '...' : content;
  }

  const start = Math.max(0, bestIndex - 60);
  const end = Math.min(content.length, bestIndex + maxLength - 60);
  let snippet = content.slice(start, end).trim();

  if (start > 0) snippet = '...' + snippet;
  if (end < content.length) snippet = snippet + '...';

  return snippet;
}

export const LegalService = {
  // --- DOCUMENTS ---
  async getDocuments(filterType?: DocumentType): Promise<LegalDocument[]> {
    if (!filterType) return LEGAL_DOCUMENTS;
    return LEGAL_DOCUMENTS.filter(d => d.docType === filterType);
  },

  async getDocumentBySlug(slug: string): Promise<LegalDocument | null> {
    return LEGAL_DOCUMENTS.find(d => d.slug === slug) || null;
  },

  async getDocumentById(id: string): Promise<LegalDocument | null> {
    return LEGAL_DOCUMENTS.find(d => d.id === id) || null;
  },

  // --- STRUCTURE ARBORESCENTE ---
  async getDocumentStructure(documentId: string): Promise<DocumentNode[]> {
    return DOCUMENT_NODES
      .filter(n => n.documentId === documentId)
      .sort((a, b) => a.orderIndex - b.orderIndex);
  },

  // --- ARTICLES ---
  async getArticlesByDocument(documentId: string): Promise<Article[]> {
    return ARTICLES
      .filter(a => a.documentId === documentId)
      .sort((a, b) => a.orderIndex - b.orderIndex);
  },

  async getArticleById(id: string): Promise<Article | null> {
    return ARTICLES.find(a => a.id === id) || null;
  },

  async getArticleBySlug(documentSlug: string, articleSlug: string): Promise<{ article: Article; document: LegalDocument; node?: DocumentNode } | null> {
    const doc = await this.getDocumentBySlug(documentSlug);
    if (!doc) return null;

    const article = ARTICLES.find(a => a.documentId === doc.id && a.slug === articleSlug);
    if (!article) return null;

    const node = DOCUMENT_NODES.find(n => n.id === article.nodeId);
    return { article, document: doc, node };
  },

  // --- JURISPRUDENCE ---
  async getJurisprudence(limit: number = 20): Promise<CourtDecision[]> {
    return COURT_DECISIONS.slice(0, limit);
  },

  async getCourtDecisionBySlug(slug: string): Promise<CourtDecision | null> {
    return COURT_DECISIONS.find(d => d.slug === slug) || null;
  },

  // --- TRAITÉS ET NORMES INTERNATIONALES ---
  async getInternationalTreaties(): Promise<InternationalTreaty[]> {
    return INTERNATIONAL_TREATIES;
  },

  // --- THÉMATIQUES ---
  async getThematics() {
    return THEMATIC_DOSSIERS;
  },

  async getThematicBySlug(slug: string) {
    return THEMATIC_DOSSIERS.find(t => t.slug === slug) || null;
  },

  // --- SOURCES OFFICIELLES ---
  async getSources() {
    return OFFICIAL_SOURCES;
  },

  // --- MOTEUR DE RECHERCHE PONDÉRÉ & MULTI-CRITÈRES ---
  async search(rawQuery: string, filters: SearchFilters = {}, page: number = 1, pageSize: number = 15): Promise<SearchResponse> {
    const query = rawQuery.trim();
    if (!query) {
      return { query: '', total: 0, results: [], page: 1, pageSize };
    }

    const normQuery = normalizeText(query);
    const queryTerms = normQuery.split(/\s+/).filter(t => t.length > 1);

    const scoredResults: SearchResultItem[] = [];

    // 1. Recherche dans les Articles
    for (const article of ARTICLES) {
      const doc = LEGAL_DOCUMENTS.find(d => d.id === article.documentId);
      if (!doc) continue;

      if (filters.docType && filters.docType !== 'ALL' && doc.docType !== filters.docType) {
        continue;
      }
      if (filters.status && filters.status !== 'ALL' && article.currentVersion.status !== filters.status) {
        continue;
      }

      let score = 0;
      const matched: string[] = [];

      const normArtNum = normalizeText(article.articleNumber);
      const normContent = normalizeText(article.currentVersion.content);
      const normDocTitle = normalizeText(doc.title);

      // Correspondance exacte du numéro d'article (Poids maximal: A)
      if (normArtNum === normQuery || normArtNum.includes(normQuery)) {
        score += 150;
        matched.push(article.articleNumber);
      }

      for (const term of queryTerms) {
        if (normArtNum.includes(term)) {
          score += 40;
          if (!matched.includes(term)) matched.push(term);
        }
        if (normDocTitle.includes(term)) {
          score += 15;
          if (!matched.includes(term)) matched.push(term);
        }
        const occurrences = (normContent.match(new RegExp(term, 'g')) || []).length;
        if (occurrences > 0) {
          score += Math.min(occurrences * 8, 40);
          if (!matched.includes(term)) matched.push(term);
        }
      }

      if (score > 0) {
        scoredResults.push({
          id: article.id,
          type: 'ARTICLE',
          title: `${article.articleNumber} — ${doc.shortTitle}`,
          reference: `${doc.officialNumber}, ${article.articleNumber}`,
          parentDocumentTitle: doc.title,
          parentDocumentSlug: doc.slug,
          snippet: extractSnippet(article.currentVersion.content, queryTerms),
          matchedTerms: matched,
          status: article.currentVersion.status,
          date: article.currentVersion.startDate,
          source: doc.sourcePublicationRef,
          url: `/codes/${doc.slug}/articles/${article.slug}`,
          score
        });
      }
    }

    // 2. Recherche dans les Documents / Lois
    for (const doc of LEGAL_DOCUMENTS) {
      if (filters.docType && filters.docType !== 'ALL' && doc.docType !== filters.docType) {
        continue;
      }
      if (filters.status && filters.status !== 'ALL' && doc.status !== filters.status) {
        continue;
      }

      let score = 0;
      const matched: string[] = [];
      const normTitle = normalizeText(doc.title);
      const normNumber = normalizeText(doc.officialNumber);
      const normDesc = normalizeText(doc.description);

      if (normNumber.includes(normQuery)) {
        score += 120;
        matched.push(doc.officialNumber);
      }

      for (const term of queryTerms) {
        if (normTitle.includes(term)) {
          score += 25;
          if (!matched.includes(term)) matched.push(term);
        }
        if (normDesc.includes(term)) {
          score += 10;
          if (!matched.includes(term)) matched.push(term);
        }
      }

      if (score > 0) {
        scoredResults.push({
          id: doc.id,
          type: 'DOCUMENT',
          title: doc.title,
          reference: doc.officialNumber,
          parentDocumentTitle: doc.title,
          parentDocumentSlug: doc.slug,
          snippet: extractSnippet(doc.description, queryTerms),
          matchedTerms: matched,
          status: doc.status,
          date: doc.effectiveDate,
          source: doc.sourcePublicationRef,
          url: doc.docType === 'CODE' ? `/codes/${doc.slug}` : `/textes/${doc.slug}`,
          score
        });
      }
    }

    // 3. Recherche dans la Jurisprudence
    for (const dec of COURT_DECISIONS) {
      let score = 0;
      const matched: string[] = [];
      const normRuling = normalizeText(dec.ruling);
      const normSummary = normalizeText(dec.summary);
      const normKeywords = dec.keywords.map(k => normalizeText(k)).join(' ');

      for (const term of queryTerms) {
        if (normKeywords.includes(term)) {
          score += 30;
          if (!matched.includes(term)) matched.push(term);
        }
        if (normSummary.includes(term)) {
          score += 15;
          if (!matched.includes(term)) matched.push(term);
        }
        if (normRuling.includes(term)) {
          score += 10;
          if (!matched.includes(term)) matched.push(term);
        }
      }

      if (score > 0) {
        scoredResults.push({
          id: dec.id,
          type: 'DECISION',
          title: `${dec.jurisdiction} — ${dec.decisionNumber}`,
          reference: dec.decisionNumber,
          snippet: extractSnippet(dec.summary + ' ' + dec.ruling, queryTerms),
          matchedTerms: matched,
          status: 'EN_VIGUEUR',
          date: dec.decisionDate,
          source: dec.source,
          url: `/jurisprudence/${dec.slug}`,
          score
        });
      }
    }

    // Tri par pertinence décroissante
    scoredResults.sort((a, b) => b.score - a.score);

    const total = scoredResults.length;
    const startIndex = (page - 1) * pageSize;
    const paginated = scoredResults.slice(startIndex, startIndex + pageSize);

    return {
      query,
      total,
      results: paginated,
      page,
      pageSize
    };
  }
};
