import { MemoryProvider } from './MemoryProvider';

export class DummyMemoryProvider implements MemoryProvider {
  async remember(userId: string, data: any): Promise<void> {
    console.log(`[DummyMemory] Remembered for user ${userId}:`, data);
  }

  async recall(userId: string, query: string): Promise<any> {
    console.log(`[DummyMemory] Recalled context for user ${userId} with query:`, query);
    return null;
  }

  async flush(userId: string): Promise<void> {
    console.log(`[DummyMemory] Flushed for user ${userId}`);
  }

  async forget(userId: string, id: string): Promise<void> {
    console.log(`[DummyMemory] Forgot ${id} for user ${userId}`);
  }
}
