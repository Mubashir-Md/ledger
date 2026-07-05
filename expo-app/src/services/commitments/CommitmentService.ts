import { StorageProvider } from '@/providers/storage/StorageProvider';
import { Commitment } from '@/db/schema';

export class CommitmentService {
  private storage: StorageProvider;

  constructor(storage: StorageProvider) {
    this.storage = storage;
  }

  async getCommitments(): Promise<Commitment[]> {
    return await this.storage.getCommitments();
  }

  async createCommitment(title: string, description: string, frequency: Commitment['frequency']): Promise<Commitment> {
    return await this.storage.saveCommitment({
      title,
      description,
      frequency,
      userId: null,
    });
  }

  async updateCommitment(id: string, title: string, description: string, frequency: Commitment['frequency']): Promise<void> {
    await this.storage.updateCommitment(id, title, description, frequency);
  }

  async deleteCommitment(id: string): Promise<void> {
    await this.storage.deleteCommitment(id);
  }
}
