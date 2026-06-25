export interface LegalDocument {
  id?: number;
  type: 'CODE' | 'LAW' | 'DECREE';
  title: string;
  status: 'PUBLISHED' | 'DRAFT' | 'ARCHIVED';
  officialSource?: string;
  promulgationDate?: string;
  lastRevisionDate?: string;
}

export interface DocumentNode {
  id?: number;
  documentId: number;
  parentNodeId?: number;
  levelType: 'LIVRE' | 'TITRE' | 'CHAPITRE' | 'SECTION';
  title: string;
  orderIndex: number;
}

export interface LegalArticle {
  id?: number;
  documentId: number;
  nodeId: number;
  number: string;
  title: string;
  excerpt?: string;
  content: string;
  author?: string;
  category?: string;
  premium?: boolean;
  effectiveDate?: string;
  tags: string[];
  status: 'ACTIVE' | 'SUPERSEDED' | 'ABROGATED' | 'PUBLISHED' | 'DRAFT';
}

const API_BASE = 'http://localhost:8080/api/legal';

export const legalApi = {
  // Documents
  getDocuments: async (): Promise<LegalDocument[]> => {
    const res = await fetch(`${API_BASE}/documents`);
    if (!res.ok) throw new Error('Failed to fetch documents');
    return res.json();
  },

  getDocument: async (id: string): Promise<LegalDocument> => {
    const res = await fetch(`${API_BASE}/documents/${id}`);
    if (!res.ok) throw new Error('Failed to fetch document');
    return res.json();
  },

  saveDocument: async (doc: Partial<LegalDocument>): Promise<LegalDocument> => {
    const isNew = !doc.id;
    const res = await fetch(`${API_BASE}/documents${isNew ? '' : `/${doc.id}`}`, {
      method: isNew ? 'POST' : 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(doc),
    });
    if (!res.ok) throw new Error('Failed to save document');
    return res.json();
  },

  // Table of Contents / Nodes
  getTOC: async (documentId: string): Promise<DocumentNode[]> => {
    const res = await fetch(`${API_BASE}/documents/${documentId}/toc`);
    if (!res.ok) throw new Error('Failed to fetch TOC');
    return res.json();
  },

  saveNode: async (node: Partial<DocumentNode>): Promise<DocumentNode> => {
    const isNew = !node.id;
    const res = await fetch(`${API_BASE}/nodes${isNew ? '' : `/${node.id}`}`, {
      method: isNew ? 'POST' : 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(node),
    });
    if (!res.ok) throw new Error('Failed to save node');
    return res.json();
  },

  deleteNode: async (id: number): Promise<void> => {
    const res = await fetch(`${API_BASE}/nodes/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete node');
  },

  // Articles
  getArticles: async (documentId: string, page = 0, size = 20): Promise<any> => {
    const res = await fetch(`${API_BASE}/documents/${documentId}/articles?page=${page}&size=${size}`);
    if (!res.ok) throw new Error('Failed to fetch articles');
    return res.json();
  },

  getArticlesByNode: async (nodeId: string): Promise<LegalArticle[]> => {
    const res = await fetch(`${API_BASE}/nodes/${nodeId}/articles`);
    if (!res.ok) throw new Error('Failed to fetch articles for node');
    return res.json();
  },

  saveArticle: async (article: Partial<LegalArticle>): Promise<LegalArticle> => {
    const isNew = !article.id;
    const res = await fetch(`${API_BASE}/articles${isNew ? '' : `/${article.id}`}`, {
      method: isNew ? 'POST' : 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(article),
    });
    if (!res.ok) throw new Error('Failed to save article');
    return res.json();
  },

  getAllArticles: async (): Promise<LegalArticle[]> => {
    const res = await fetch(`${API_BASE}/articles`);
    if (!res.ok) throw new Error('Failed to fetch all articles');
    return res.json();
  },

  deleteArticle: async (id: number): Promise<void> => {
    const res = await fetch(`${API_BASE}/articles/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete article');
  },

  // Search
  search: async (query: string): Promise<LegalArticle[]> => {
    const res = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error('Failed to search articles');
    return res.json();
  },

  importStructure: async (documentId: string, content: string, format = 'markdown', clear = true): Promise<void> => {
    const res = await fetch(`${API_BASE}/documents/${documentId}/import?format=${format}&clear=${clear}`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: content,
    });
    if (!res.ok) throw new Error('Failed to import structure');
  }
};
