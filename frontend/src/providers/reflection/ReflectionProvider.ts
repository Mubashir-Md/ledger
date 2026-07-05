import { Event, Commitment, Reflection } from '@/db/schema';

export interface ReflectionProvider {
  reflect(
    events: Event[], 
    commitments: Commitment[],
    previousReflections?: Reflection[]
  ): Promise<Omit<Reflection, 'id' | 'createdAt' | 'updatedAt' | 'version' | 'deviceId' | 'deletedAt'>>;
}
