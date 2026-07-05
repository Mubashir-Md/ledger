import { MemoryProvider } from './MemoryProvider';

export class CogneeMemoryProvider implements MemoryProvider {
  private baseUrl: string;
  private tenantId: string;
  private apiKey: string;

  constructor() {
    this.baseUrl = process.env.COGNEE_API_BASE_URL || 'http://localhost:8000';
    this.tenantId = process.env.COGNEE_TENANT_ID || 'default-tenant';
    this.apiKey = process.env.COGNEE_API_KEY || ''; // If X-Api-Key is needed
  }

  private get headers() {
    return {
      'Content-Type': 'application/json',
      'X-Tenant-Id': this.tenantId,
      ...(this.apiKey ? { 'X-Api-Key': this.apiKey } : {}),
    };
  }

  async remember(userId: string, data: any): Promise<void> {
    if (!userId) {
      console.warn('[CogneeMemory] Skipping remember: Missing userId.');
      return;
    }
    
    try {
      const datasetName = `ledger-${userId}`;
      const response = await fetch(`${this.baseUrl}/api/v1/add`, {
        method: 'POST',
        headers: this.headers,
        body: JSON.stringify({
          datasetName,
          data: [data],
        }),
      });

      if (!response.ok) {
        throw new Error(`Cognee add failed: ${response.statusText}`);
      }
      
      console.log(`[CogneeMemory] Successfully queued memory for user ${userId}`);
    } catch (error) {
      console.error('[CogneeMemory] Failed to remember:', error);
      // Graceful fallback - do not throw
    }
  }

  async flush(userId: string): Promise<void> {
    if (!userId) return;

    try {
      const datasetName = `ledger-${userId}`;
      const response = await fetch(`${this.baseUrl}/api/v1/cognify`, {
        method: 'POST',
        headers: this.headers,
        body: JSON.stringify({
          datasets: [datasetName],
        }),
      });

      if (!response.ok) {
        throw new Error(`Cognee cognify failed: ${response.statusText}`);
      }
      
      console.log(`[CogneeMemory] Successfully flushed (cognified) memories for user ${userId}`);
    } catch (error) {
      console.error('[CogneeMemory] Failed to flush:', error);
    }
  }

  async recall(userId: string, query: string): Promise<any> {
    if (!userId) return null;

    try {
      const datasetName = `ledger-${userId}`;
      const response = await fetch(`${this.baseUrl}/api/v1/search`, {
        method: 'POST',
        headers: this.headers,
        body: JSON.stringify({
          query,
          datasets: [datasetName],
          search_type: 'graph_completion', // typical search type for broad context
          top_k: 10,
        }),
      });

      if (!response.ok) {
        throw new Error(`Cognee search failed: ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('[CogneeMemory] Failed to recall:', error);
      return null;
    }
  }

  async forget(userId: string, id: string): Promise<void> {
    // Cognee /delete might not be standardized, implement gracefully
    console.log(`[CogneeMemory] Forget requested for ${id}, not fully supported yet.`);
  }
}
