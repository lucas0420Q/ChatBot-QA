export type Role = 'user' | 'assistant';
export interface Attachment { id: string; name: string; size: number; type: string; url?: string; }
export interface Message { id: string; role: Role; content: string; attachments?: Attachment[]; createdAt: string; }
