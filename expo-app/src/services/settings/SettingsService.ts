import { StorageProvider } from '@/providers/storage/StorageProvider';

export class SettingsService {
  private storage: StorageProvider;

  constructor(storage: StorageProvider) {
    this.storage = storage;
  }

  async getSetting(key: string, defaultValue: string = ''): Promise<string> {
    const result = await this.storage.getSetting(key);
    return result !== null ? result : defaultValue;
  }

  async setSetting(key: string, value: string): Promise<void> {
    await this.storage.saveSetting(key, value);
  }
}
