import { StorageProvider } from '@/providers/storage/StorageProvider';
import { Event } from '@/db/schema';

export class EventService {
  private storage: StorageProvider;

  constructor(storage: StorageProvider) {
    this.storage = storage;
  }

  async getEvents(): Promise<Event[]> {
    return await this.storage.getEvents();
  }

  async createEvent(rawText: string, source: 'text' | 'voice' | 'ocr' = 'text'): Promise<Event> {
    return await this.storage.saveEvent({
      rawText,
      source,
      userId: null,
    });
  }
}
