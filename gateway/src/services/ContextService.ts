import { getDb } from '../../db';

export class ContextService {
  async getContext(userId: string | null) {
    const db = await getDb();
    
    // In a real application, we would fetch context based on time of day, active routines, etc.
    const now = new Date();
    const timeOfDay = this.getTimeOfDay(now);
    
    // For now, we'll fetch basic data if we have the new schema implemented correctly.
    // If not, we fall back to generic context.
    
    let activeRoutines = [];
    try {
      activeRoutines = await db.all(
        'SELECT * FROM routines WHERE (userId = ? OR userId IS NULL) AND timeOfDay = ?', 
        [userId, timeOfDay]
      );
    } catch (e) {
      console.warn("Routines table might not exist yet in gateway DB.");
    }

    let relevantCommitments = [];
    try {
      relevantCommitments = await db.all(
        "SELECT * FROM commitments WHERE (userId = ? OR userId IS NULL)",
        [userId]
      );
    } catch (e) {
      console.warn("Commitments query failed.");
    }

    return {
      time: now.toISOString(),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      timeOfDay,
      activeRoutines,
      relevantCommitments,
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
