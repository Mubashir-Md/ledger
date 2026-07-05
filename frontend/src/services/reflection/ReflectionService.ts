import { StorageProvider } from '@/providers/storage/StorageProvider';
import { ReflectionProvider } from '@/providers/reflection/ReflectionProvider';
import { Reflection } from '@/db/schema';

export class ReflectionService {
  private storage: StorageProvider;
  private reflectionProvider: ReflectionProvider;

  constructor(storage: StorageProvider, reflectionProvider: ReflectionProvider) {
    this.storage = storage;
    this.reflectionProvider = reflectionProvider;
  }

  async getReflections(): Promise<Reflection[]> {
    return await this.storage.getReflections();
  }

  async reflect(): Promise<Reflection> {
    const events = await this.storage.getEvents();
    const commitments = await this.storage.getCommitments();
    const previousReflections = await this.storage.getReflections();

    // The Ledger Gateway (via GatewayReflectionProvider) handles the actual memory orchestration
    // and returns the stateless reflection.
    const reflectionData = await this.reflectionProvider.reflect(events, commitments, previousReflections);

    // Save locally
    return await this.storage.saveReflection(reflectionData);
  }
}
