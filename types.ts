
export enum UserRole {
  OWNER = 'OWNER',
  HOST = 'HOST'
}

export type MessageType = 'text' | 'image' | 'video' | 'audio';

export interface Plan {
  id: string;
  name: string;
  price: string;
  smsLimit: number; // 0 para ilimitado
  features: string[];
  allowedMedias: MessageType[];
}

export interface FunnelStep {
  id: string;
  type: MessageType;
  content: string;
  delay: number; // em minutos
  mediaUrl?: string;
}

export interface Store {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  planId: string;
  smsUsed: number;
}
