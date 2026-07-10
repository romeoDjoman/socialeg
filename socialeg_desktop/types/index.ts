export interface Domain {
  id: number;
  name: string;
  slugId: string;
  description: string;
  icon: string | null;
  color: string | null;
}

export interface LegalDocument {
  id: number;
  type: string;
  title: string;
  status: string | null;
  officialSource: string | null;
  promulgationDate: string | null;
  lastRevisionDate: string | null;
  description: string | null;
  isPremium: boolean;
  domain: Domain;
}

export interface DocumentNode {
  id: number;
  title: string;
  type: string;
  order_index: number;
  parent_id: number | null;
  legal_document_id: number;
  parent?: DocumentNode;
  children?: DocumentNode[];
  articles?: LegalArticle[];
}

export interface LegalArticle {
  id: number;
  title: string;
  content: string;
  number: string | null;
  document_node_id: number;
  legal_document_id: number;
}

export interface News {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  imageUrl: string;
  publishDate: string;
  colorHex: string;
  isPremium: boolean;
}

export interface ApiResponse<T> {
  data: T;
}

export interface PaginatedApiResponse<T> {
  data: T;
  meta?: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}
