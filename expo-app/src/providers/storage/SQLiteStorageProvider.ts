import { db } from '@/db/sqlite';
import { Event, Commitment, Reflection, Setting } from '@/db/schema';
import * as Crypto from 'expo-crypto';
import { StorageProvider } from './StorageProvider';

export class SQLiteStorageProvider implements StorageProvider {
  // Events
  async getEvents(): Promise<Event[]> {
    return await db.getAllAsync<Event>('SELECT * FROM events ORDER BY createdAt DESC');
  }

  async saveEvent(event: Omit<Event, 'id' | 'createdAt' | 'updatedAt' | 'version' | 'deviceId' | 'deletedAt'>): Promise<Event> {
    const id = Crypto.randomUUID();
    const createdAt = Date.now();
    const deviceId = 'mobile';
    
    await db.runAsync(
      'INSERT INTO events (id, rawText, source, createdAt, updatedAt, version, deviceId) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [id, event.rawText, event.source, createdAt, createdAt, 1, deviceId]
    );

    return {
      id,
      ...event,
      createdAt,
      updatedAt: createdAt,
      version: 1,
      deviceId
    };
  }
  
  // Commitments
  async getCommitments(): Promise<Commitment[]> {
    return await db.getAllAsync<Commitment>('SELECT * FROM commitments WHERE deletedAt IS NULL ORDER BY createdAt DESC');
  }

  async saveCommitment(commitment: Omit<Commitment, 'id' | 'createdAt' | 'updatedAt' | 'version' | 'deviceId' | 'deletedAt'>): Promise<Commitment> {
    const id = Crypto.randomUUID();
    const createdAt = Date.now();
    const deviceId = 'mobile';

    await db.runAsync(
      'INSERT INTO commitments (id, title, description, frequency, createdAt, updatedAt, version, deviceId) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [id, commitment.title, commitment.description, commitment.frequency, createdAt, createdAt, 1, deviceId]
    );

    return { id, ...commitment, createdAt, updatedAt: createdAt, version: 1, deviceId };
  }

  async updateCommitment(id: string, title: string, description: string, frequency: Commitment['frequency']): Promise<void> {
    const updatedAt = Date.now();
    await db.runAsync(
      'UPDATE commitments SET title = ?, description = ?, frequency = ?, updatedAt = ?, version = version + 1 WHERE id = ?',
      [title, description, frequency, updatedAt, id]
    );
  }

  async deleteCommitment(id: string): Promise<void> {
    const deletedAt = Date.now();
    await db.runAsync('UPDATE commitments SET deletedAt = ?, updatedAt = ?, version = version + 1 WHERE id = ?', [deletedAt, deletedAt, id]);
  }

  // Reflections
  async getReflections(): Promise<Reflection[]> {
    return await db.getAllAsync<Reflection>('SELECT * FROM reflections ORDER BY createdAt DESC');
  }

  async saveReflection(reflection: Omit<Reflection, 'id' | 'createdAt' | 'updatedAt' | 'version' | 'deviceId' | 'deletedAt'>): Promise<Reflection> {
    const id = Crypto.randomUUID();
    const createdAt = Date.now();
    const deviceId = 'mobile';
    
    await db.runAsync(
      'INSERT INTO reflections (id, title, summary, honoredCommitments, pendingCommitments, createdAt, updatedAt, version, deviceId) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        id,
        reflection.title,
        reflection.summary,
        reflection.honoredCommitments,
        reflection.pendingCommitments,
        createdAt,
        createdAt,
        1,
        deviceId
      ]
    );

    return {
      id,
      ...reflection,
      createdAt,
      updatedAt: createdAt,
      version: 1,
      deviceId
    };
  }

  // Settings
  async getSetting(key: string): Promise<string | null> {
    const result = await db.getFirstAsync<Setting>('SELECT value FROM settings WHERE key = ?', [key]);
    return result ? result.value : null;
  }

  async saveSetting(key: string, value: string): Promise<void> {
    const updatedAt = Date.now();
    const deviceId = 'mobile';
    await db.runAsync(
      'INSERT INTO settings (key, value, updatedAt, version, deviceId) VALUES (?, ?, ?, 1, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updatedAt = excluded.updatedAt, version = version + 1',
      [key, value, updatedAt, deviceId]
    );
  }
}
