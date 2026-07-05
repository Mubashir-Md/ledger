import { Event, Commitment, Reflection, Setting } from '@/db/schema';

export interface StorageProvider {
  // Events
  getEvents(): Promise<Event[]>;
  saveEvent(event: Omit<Event, 'id' | 'createdAt' | 'updatedAt' | 'version' | 'deviceId' | 'deletedAt'>): Promise<Event>;
  
  // Commitments
  getCommitments(): Promise<Commitment[]>;
  saveCommitment(commitment: Omit<Commitment, 'id' | 'createdAt' | 'updatedAt' | 'version' | 'deviceId' | 'deletedAt'>): Promise<Commitment>;
  updateCommitment(id: string, title: string, description: string, frequency: Commitment['frequency']): Promise<void>;
  deleteCommitment(id: string): Promise<void>;

  // Reflections
  getReflections(): Promise<Reflection[]>;
  saveReflection(reflection: Omit<Reflection, 'id' | 'createdAt' | 'updatedAt' | 'version' | 'deviceId' | 'deletedAt'>): Promise<Reflection>;

  // Settings
  getSetting(key: string): Promise<string | null>;
  saveSetting(key: string, value: string): Promise<void>;
}
