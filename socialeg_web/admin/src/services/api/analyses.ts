export interface AnalysisCategory {
  id?: number;
  name: string;
  slug: string;
  colorCode: string;
}

export interface AnalysisTag {
  id?: number;
  name: string;
  slug: string;
}

export interface Expert {
  id?: number;
  fullName: string;
  titleRole: string;
  bio: string;
  avatarUrl: string;
  linkedinUrl?: string;
}

export interface Analysis {
  id?: number;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  status: 'DRAFT' | 'IN_REVIEW' | 'PUBLISHED' | 'ARCHIVED';
  publishedAt?: string;
  readingTimeMinutes?: number;
  viewCount?: number;
  expert?: Expert;
  category?: AnalysisCategory;
  tags?: AnalysisTag[];
}

const API_BASE = 'http://localhost:8080/api/v1/analyses/admin';
const PUBLIC_API = 'http://localhost:8080/api/v1/analyses';

export const analysesApi = {
  getAll: async (): Promise<Analysis[]> => {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error('Failed to fetch analyses');
    return res.json();
  },
  
  getById: async (id: string): Promise<Analysis> => {
    const res = await fetch(`${PUBLIC_API}/${id}`);
    if (!res.ok) throw new Error('Failed to fetch analysis details');
    return res.json();
  },

  create: async (analysis: Partial<Analysis>): Promise<Analysis> => {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(analysis),
    });
    if (!res.ok) throw new Error('Failed to create analysis');
    return res.json();
  },

  update: async (id: string, analysis: Partial<Analysis>): Promise<Analysis> => {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(analysis),
    });
    if (!res.ok) throw new Error('Failed to update analysis');
    return res.json();
  },

  delete: async (id: string): Promise<void> => {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete analysis');
  }
};
