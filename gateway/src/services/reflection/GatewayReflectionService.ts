import { MemoryProvider } from '../../providers/memory/MemoryProvider';
import { ReflectionProvider, ReflectionRequest, ReflectionResponse } from '../../providers/reflection/ReflectionProvider';
import { ContextBuilder } from './ContextBuilder';

export class GatewayReflectionService {
  private memoryProvider: MemoryProvider;
  private reflectionProvider: ReflectionProvider;
  private contextBuilder: ContextBuilder;

  constructor(memoryProvider: MemoryProvider, reflectionProvider: ReflectionProvider, contextBuilder: ContextBuilder) {
    this.memoryProvider = memoryProvider;
    this.reflectionProvider = reflectionProvider;
    this.contextBuilder = contextBuilder;
  }

  async generateReflection(request: ReflectionRequest): Promise<ReflectionResponse> {
    const userId = request.userId || null;

    // 1. Build the full reflection context
    const fullContext = await this.contextBuilder.build({
      events: request.events || [],
      commitments: request.commitments || [],
      userId
    });

    // 2. Generate the reflection via AI Provider (e.g. Gemini)
    const response = await this.reflectionProvider.reflect({
      ...request,
      context: fullContext
    });

    // 3. Remember the newly generated reflection and individual events/commitments in Cognee
    if (userId) {
      // Background memory saving to not block the response
      this.rememberContextAndReflection(userId, request, response).catch(e => {
        console.error('[GatewayReflectionService] Background memory save failed:', e);
      });
    }

    // 4. Return the response to the Expo app
    return response;
  }

  private async rememberContextAndReflection(userId: string, request: ReflectionRequest, response: ReflectionResponse) {
    // Remember each event individually
    if (request.events) {
      for (const event of request.events) {
        await this.memoryProvider.remember(userId, { type: 'event', ...event });
      }
    }

    // Remember commitments individually
    if (request.commitments) {
      for (const commitment of request.commitments) {
        await this.memoryProvider.remember(userId, { type: 'commitment', ...commitment });
      }
    }

    // Remember the generated reflection
    await this.memoryProvider.remember(userId, { type: 'reflection', ...response });

    // Flush to trigger 'cognify' if supported
    if (this.memoryProvider.flush) {
      await this.memoryProvider.flush(userId);
    }
  }
}
