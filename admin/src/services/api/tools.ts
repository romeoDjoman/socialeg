const API_URL = 'http://localhost:8080/api/v1/tools';

export interface Tool {
  id?: number;
  title: string;
  description: string;
  category: string;
  fileUrl?: string;
  fileFormat?: string;
  fileSize?: string;
  publishedAt?: string;
  downloadCount?: number;
}

export const toolsApi = {
  getAll: async (category?: string): Promise<Tool[]> => {
    const url = category ? `${API_URL}?category=${encodeURIComponent(category)}` : API_URL;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch tools');
    return res.json();
  },
  
  getById: async (id: number): Promise<Tool> => {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error('Failed to fetch tool details');
    return res.json();
  },
  
  create: async (data: Tool): Promise<Tool> => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create tool');
    return res.json();
  },
  
  update: async (id: number, data: Tool): Promise<Tool> => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update tool');
    return res.json();
  },
  
  delete: async (id: number): Promise<void> => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete tool');
  }
};
