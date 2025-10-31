export interface Partner {
  id: number;
  name: string;
  service: string;
  imageUrl: string;
}

export interface Destination {
  id: number;
  name: string;
  country: string;
  imageUrl: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  imageUrl?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}