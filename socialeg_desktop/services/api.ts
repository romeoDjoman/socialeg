import { Domain, LegalDocument, DocumentNode, LegalArticle, ApiResponse, PaginatedApiResponse } from '../types';

const API_BASE_URL = 'https://socialeg-backend-laravel.onrender.com/api';

const DEFAULT_FETCH_OPTIONS: RequestInit = {
  next: { revalidate: 3600 } // Revalidate every hour
};

export async function getDomains(): Promise<Domain[]> {
  const res = await fetch(`${API_BASE_URL}/domains`, DEFAULT_FETCH_OPTIONS);
  if (!res.ok) throw new Error('Failed to fetch domains');
  const json: ApiResponse<Domain[]> = await res.json();
  return json.data;
}

export async function getLegalDocuments(): Promise<LegalDocument[]> {
  const res = await fetch(`${API_BASE_URL}/legal-documents`, DEFAULT_FETCH_OPTIONS);
  if (!res.ok) throw new Error('Failed to fetch legal documents');
  const json: ApiResponse<LegalDocument[]> = await res.json();
  return json.data;
}

export async function getLegalDocument(id: number | string): Promise<LegalDocument> {
  const res = await fetch(`${API_BASE_URL}/legal-documents/${id}`, DEFAULT_FETCH_OPTIONS);
  if (!res.ok) throw new Error('Failed to fetch legal document');
  const json: ApiResponse<LegalDocument> = await res.json();
  return json.data;
}

export async function getNews(): Promise<any[]> {
  const res = await fetch(`${API_BASE_URL}/news`, DEFAULT_FETCH_OPTIONS);
  if (!res.ok) throw new Error('Failed to fetch news');
  const json: ApiResponse<any[]> = await res.json();
  return json.data;
}

export async function getDocumentNodes(documentId: number | string): Promise<DocumentNode[]> {
  const res = await fetch(`${API_BASE_URL}/document-nodes?documentId=${documentId}`, DEFAULT_FETCH_OPTIONS);
  if (!res.ok) throw new Error('Failed to fetch document nodes');
  const json: ApiResponse<DocumentNode[]> = await res.json();
  
  // The API returns a flat list of nodes. We need to build a tree structure.
  return buildNodeTree(json.data);
}

export async function getLegalArticlesByNode(nodeId: number | string): Promise<LegalArticle[]> {
  // We use size=5000 to ensure we get all articles for the node in one page for reading
  const res = await fetch(`${API_BASE_URL}/legal-articles?nodeId=${nodeId}&size=5000`, DEFAULT_FETCH_OPTIONS);
  if (!res.ok) throw new Error('Failed to fetch legal articles');
  const json: PaginatedApiResponse<LegalArticle[]> = await res.json();
  return json.data;
}

export async function getLegalArticlesByDocument(documentId: number | string): Promise<LegalArticle[]> {
  const res = await fetch(`${API_BASE_URL}/legal-articles?documentId=${documentId}&size=5000`, DEFAULT_FETCH_OPTIONS);
  if (!res.ok) throw new Error('Failed to fetch legal articles');
  const json: PaginatedApiResponse<LegalArticle[]> = await res.json();
  return json.data;
}

// Utility to build a tree from a flat array based on parent_id
function buildNodeTree(nodes: DocumentNode[]): DocumentNode[] {
  const map = new Map<number, DocumentNode>();
  const roots: DocumentNode[] = [];

  // Initialize map with empty children arrays
  nodes.forEach(node => {
    map.set(node.id, { ...node, children: [] });
  });

  // Build the tree
  nodes.forEach(node => {
    const nodeWithChildren = map.get(node.id)!;
    if (node.parent_id === null || !map.has(node.parent_id)) {
      roots.push(nodeWithChildren);
    } else {
      map.get(node.parent_id)!.children!.push(nodeWithChildren);
    }
  });

  return roots;
}
