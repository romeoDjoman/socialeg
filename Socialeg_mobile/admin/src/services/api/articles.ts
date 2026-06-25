export interface Article {
  id?: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  premium: boolean;
  publishDate?: string;
}

const API_BASE = 'http://localhost:8080/api/articles';

export const articlesApi = {
  getAll: async (): Promise<Article[]> => {
    const res = await fetch(`${API_BASE}/admin`);
    if (!res.ok) throw new Error('Failed to fetch articles');
    return res.json();
  },

  getById: async (id: string): Promise<Article> => {
    const res = await fetch(`${API_BASE}/${id}`);
    if (!res.ok) throw new Error('Failed to fetch article');
    return res.json();
  },

  create: async (article: Article): Promise<Article> => {
    const res = await fetch(`${API_BASE}/admin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(article),
    });
    if (!res.ok) throw new Error('Failed to create article');
    return res.json();
  },

  update: async (id: string, article: Article): Promise<Article> => {
    const res = await fetch(`${API_BASE}/admin/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(article),
    });
    if (!res.ok) throw new Error('Failed to update article');
    return res.json();
  },

  delete: async (id: string): Promise<void> => {
    const res = await fetch(`${API_BASE}/admin/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete article');
  },

  getCategories: async (): Promise<string[]> => {
    const res = await fetch(`${API_BASE}/admin/categories`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
  },

  getAuthors: async (): Promise<string[]> => {
    const res = await fetch(`${API_BASE}/admin/authors`);
    if (!res.ok) throw new Error('Failed to fetch authors');
    return res.json();
  },
};
