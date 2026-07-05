export interface MemoryProvider {
  /**
   * Remembers an object (event, reflection, commitment, etc.)
   */
  remember(userId: string, data: any): Promise<void>;

  /**
   * Recalls relevant memory context for a given query
   */
  recall(userId: string, query: string): Promise<any>;

  /**
   * Flushes/processes staged memories (e.g. triggers 'cognify')
   */
  flush?(userId: string): Promise<void>;

  /**
   * Forgets a specific memory by ID
   */
  forget?(userId: string, id: string): Promise<void>;
}
