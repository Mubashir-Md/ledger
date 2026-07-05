import { openDB, IDBPDatabase, DBSchema } from 'idb';
import { StorageProvider } from './StorageProvider';
import { Event, Commitment, Reflection, Setting } from '@/db/schema';

interface LedgerDB extends DBSchema {
  events: {
    key: string;
    value: Event;
    indexes: { 'createdAt': number };
  };
  commitments: {
    key: string;
    value: Commitment;
    indexes: { 'createdAt': number, 'deletedAt': number };
  };
  reflections: {
    key: string;
    value: Reflection;
    indexes: { 'createdAt': number };
  };
  settings: {
    key: string;
    value: Setting;
  };
}

export class IndexedDBStorageProvider implements StorageProvider {
  private dbPromise: Promise<IDBPDatabase<LedgerDB>>;

  constructor() {
    this.dbPromise = openDB<LedgerDB>('ledger-db', 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('events')) {
          const store = db.createObjectStore('events', { keyPath: 'id' });
          store.createIndex('createdAt', 'createdAt');
        }
        if (!db.objectStoreNames.contains('commitments')) {
          const store = db.createObjectStore('commitments', { keyPath: 'id' });
          store.createIndex('createdAt', 'createdAt');
          store.createIndex('deletedAt', 'deletedAt');
        }
        if (!db.objectStoreNames.contains('reflections')) {
          const store = db.createObjectStore('reflections', { keyPath: 'id' });
          store.createIndex('createdAt', 'createdAt');
        }
        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings', { keyPath: 'key' });
        }
      }
    });
  }

  // Events
  async getEvents(): Promise<Event[]> {
    const db = await this.dbPromise;
    const all = await db.getAllFromIndex('events', 'createdAt');
    return all.reverse(); // Order by createdAt DESC
  }

  async saveEvent(event: Omit<Event, 'id' | 'createdAt' | 'updatedAt' | 'version' | 'deviceId' | 'deletedAt'>): Promise<Event> {
    const db = await this.dbPromise;
    const id = crypto.randomUUID();
    const createdAt = Date.now();
    const deviceId = 'web';
    
    const newEvent: Event = {
      ...event,
      id,
      createdAt,
      updatedAt: createdAt,
      version: 1,
      deviceId
    };
    
    await db.put('events', newEvent);
    return newEvent;
  }
  
  // Commitments
  async getCommitments(): Promise<Commitment[]> {
    const db = await this.dbPromise;
    const all = await db.getAllFromIndex('commitments', 'createdAt');
    // Filter out deleted and reverse
    return all.filter(c => !c.deletedAt).reverse();
  }

  async saveCommitment(commitment: Omit<Commitment, 'id' | 'createdAt' | 'updatedAt' | 'version' | 'deviceId' | 'deletedAt'>): Promise<Commitment> {
    const db = await this.dbPromise;
    const id = crypto.randomUUID();
    const createdAt = Date.now();
    const deviceId = 'web';

    const newCommitment: Commitment = {
      ...commitment,
      id,
      createdAt,
      updatedAt: createdAt,
      version: 1,
      deviceId
    };

    await db.put('commitments', newCommitment);
    return newCommitment;
  }

  async updateCommitment(id: string, title: string, description: string, frequency: Commitment['frequency']): Promise<void> {
    const db = await this.dbPromise;
    const existing = await db.get('commitments', id);
    if (existing) {
      existing.title = title;
      existing.description = description;
      existing.frequency = frequency;
      existing.updatedAt = Date.now();
      existing.version = existing.version + 1;
      await db.put('commitments', existing);
    }
  }

  async deleteCommitment(id: string): Promise<void> {
    const db = await this.dbPromise;
    const existing = await db.get('commitments', id);
    if (existing) {
      existing.deletedAt = Date.now();
      existing.updatedAt = Date.now();
      existing.version = existing.version + 1;
      await db.put('commitments', existing);
    }
  }

  // Reflections
  async getReflections(): Promise<Reflection[]> {
    const db = await this.dbPromise;
    const all = await db.getAllFromIndex('reflections', 'createdAt');
    return all.reverse();
  }

  async saveReflection(reflection: Omit<Reflection, 'id' | 'createdAt' | 'updatedAt' | 'version' | 'deviceId' | 'deletedAt'>): Promise<Reflection> {
    const db = await this.dbPromise;
    const id = crypto.randomUUID();
    const createdAt = Date.now();
    const deviceId = 'web';
    
    const newReflection: Reflection = {
      ...reflection,
      id,
      createdAt,
      updatedAt: createdAt,
      version: 1,
      deviceId
    };

    await db.put('reflections', newReflection);
    return newReflection;
  }

  // Settings
  async getSetting(key: string): Promise<string | null> {
    const db = await this.dbPromise;
    const setting = await db.get('settings', key);
    return setting ? setting.value : null;
  }

  async saveSetting(key: string, value: string): Promise<void> {
    const db = await this.dbPromise;
    const existing = await db.get('settings', key);
    
    const setting: Setting = {
      key,
      value,
      updatedAt: Date.now(),
      version: existing ? existing.version + 1 : 1,
      deviceId: 'web',
      userId: null
    };

    await db.put('settings', setting);
  }
}
