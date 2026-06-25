export interface News {
  id?: number;
  title: string;
  excerpt?: string;
  content: string;
  category?: string;
  colorHex?: string;
  imageUrl?: string;
  author?: string;
  publishDate?: string;
  status: 'draft' | 'published' | 'archived';
}

const API_BASE = 'http://localhost:8080/api/news/admin';

export const newsApi = {
  getAll: async (): Promise<News[]> => {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error('Failed to fetch news');
    return res.json();
  },
  
  getById: async (id: string): Promise<News> => {
    const res = await fetch(`http://localhost:8080/api/news/${id}`); // Public endpoint is fine for detail, but we can use admin if needed
    if (!res.ok) throw new Error('Failed to fetch news details');
    return res.json();
  },

  create: async (news: News): Promise<News> => {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(news),
    });
    if (!res.ok) throw new Error('Failed to create news');
    return res.json();
  },

  update: async (id: string, news: News): Promise<News> => {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(news),
    });
    if (!res.ok) throw new Error('Failed to update news');
    return res.json();
  },

  delete: async (id: string): Promise<void> => {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete news');
  },

  getCategories: async (): Promise<string[]> => {
    const res = await fetch(`${API_BASE}/categories`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
  },

  getAuthors: async (): Promise<string[]> => {
    const res = await fetch(`${API_BASE}/authors`);
    if (!res.ok) throw new Error('Failed to fetch authors');
    return res.json();
  }
};
