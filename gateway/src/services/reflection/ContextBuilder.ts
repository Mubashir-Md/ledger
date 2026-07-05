import { MemoryProvider } from '../../providers/memory/MemoryProvider';
import { getDb } from '../../../db';

export interface ContextPayload {
  events: any[];
  commitments: any[];
  userId: string | null;
}

export class ContextBuilder {
  private memoryProvider: MemoryProvider;

  constructor(memoryProvider: MemoryProvider) {
    this.memoryProvider = memoryProvider;
  }

  async build(payload: ContextPayload) {
    const { events, commitments, userId } = payload;
    
    // 1. Get Environmental data (Time, Routines)
    const now = new Date();
    const timeOfDay = this.getTimeOfDay(now);
    
    let activeRoutines: any[] = [];
    if (userId) {
      try {
        const db = await getDb();
        activeRoutines = await db.all(
          'SELECT * FROM routines WHERE (userId = ? OR userId IS NULL) AND timeOfDay = ?', 
          [userId, timeOfDay]
        );
      } catch (e) {
        console.warn("[ContextBuilder] Routines table query failed.");
      }
    }

    // 2. Generate a tailored query for the MemoryProvider
    const query = `Given today's events (${events.length}) and active commitments (${commitments.length}), retrieve the most relevant long-term memories, relationships, previous reflections, unfinished commitments, and recurring routines that should influence today's reflection for user ${userId}.`;

    // 3. Recall from MemoryProvider
    let recalledMemories = null;
    if (userId) {
      recalledMemories = await this.memoryProvider.recall(userId, query);
    }

    // 4. Combine all context
    return {
      environment: {
        time: now.toISOString(),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        timeOfDay,
      },
      todayEvents: events,
      activeCommitments: commitments,
      activeRoutines,
      recalledMemories,
    };
  }

  private getTimeOfDay(date: Date): 'morning' | 'afternoon' | 'evening' | 'night' {
    const hour = date.getHours();
    if (hour >= 5 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 17) return 'afternoon';
    if (hour >= 17 && hour < 21) return 'evening';
    return 'night';
  }
}
