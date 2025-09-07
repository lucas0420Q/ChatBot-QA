export const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
export const API = (path: string, init?: RequestInit) =>
  fetch(`${API_BASE}${path}`, init);
