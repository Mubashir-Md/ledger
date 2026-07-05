import { MemoryProvider } from './memory/MemoryProvider';
import { CogneeMemoryProvider } from './memory/CogneeMemoryProvider';
import { DummyMemoryProvider } from './memory/DummyMemoryProvider';
import { ReflectionProvider } from './reflection/ReflectionProvider';
import { GeminiReflectionProvider } from './reflection/GeminiReflectionProvider';

export class ProviderFactory {
  static createMemoryProvider(): MemoryProvider {
    const providerType = process.env.MEMORY_PROVIDER || 'dummy';
    
    switch (providerType.toLowerCase()) {
      case 'cognee':
        return new CogneeMemoryProvider();
      case 'dummy':
      default:
        return new DummyMemoryProvider();
    }
  }

  static createReflectionProvider(): ReflectionProvider {
    // Currently only Gemini is implemented at the Gateway level
    return new GeminiReflectionProvider();
  }
}
