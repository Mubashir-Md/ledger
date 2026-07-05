import { Request, Response } from 'express';
import { GatewayReflectionService } from '../services/reflection/GatewayReflectionService';
import { ProviderFactory } from '../providers/ProviderFactory';
import { ContextBuilder } from '../services/reflection/ContextBuilder';

// Instantiate dependencies using Factory
const memoryProvider = ProviderFactory.createMemoryProvider();
const reflectionProvider = ProviderFactory.createReflectionProvider();
const contextBuilder = new ContextBuilder(memoryProvider);
const gatewayReflectionService = new GatewayReflectionService(memoryProvider, reflectionProvider, contextBuilder);

export class ReflectionController {
  static async reflect(req: Request, res: Response) {
    try {
      const { events, commitments, previousReflections } = req.body;
      const userId = req.headers['x-user-id'] as string | undefined || null;
      
      if (!events || !commitments) {
        return res.status(400).json({ success: false, error: 'Events and commitments are required.' });
      }

      const response = await gatewayReflectionService.generateReflection({
        events,
        commitments,
        previousReflections,
        userId
      });

      // Backend is stateless for reflections, so we just return it.
      res.json({ success: true, reflection: response });
    } catch (error: any) {
      console.error('ReflectionController error:', error);
      res.status(500).json({ success: false, error: error.message || 'Failed to generate reflection.' });
    }
  }
}
