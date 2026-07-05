import { Event, Commitment, Reflection } from '@/db/schema';
import { ReflectionProvider } from './ReflectionProvider';

export class GatewayReflectionProvider implements ReflectionProvider {
  async reflect(
    events: Event[], 
    commitments: Commitment[],
    previousReflections?: Reflection[]
  ): Promise<Omit<Reflection, 'id' | 'createdAt' | 'updatedAt' | 'version' | 'deviceId' | 'deletedAt'>> {
    
    // Call the Ledger Gateway API
    const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.0.184:3000';
    const response = await fetch(`${API_URL}/api/reflections`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        events,
        commitments,
        previousReflections
      })
    });

    if (!response.ok) {
      throw new Error(`Failed to generate reflection: ${response.statusText}`);
    }

    const data = await response.json();
    if (!data.success) {
      throw new Error(data.error || 'Failed to generate reflection');
    }

    const reflectionData = data.reflection;

    return {
      title: reflectionData.title,
      summary: reflectionData.summary,
      honoredCommitments: JSON.stringify(reflectionData.honoredCommitments || []),
      pendingCommitments: JSON.stringify(reflectionData.pendingCommitments || []),
      userId: null
    };
  }
}
