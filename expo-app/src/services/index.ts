import { SQLiteStorageProvider } from '@/providers/storage/SQLiteStorageProvider';
import { GatewayReflectionProvider } from '@/providers/reflection/GatewayReflectionProvider';
import { ExpoNotificationProvider } from '@/providers/notification/ExpoNotificationProvider';

import { EventService as CoreEventService } from './ledger/EventService';
import { CommitmentService as CoreCommitmentService } from './commitments/CommitmentService';
import { ReflectionService as CoreReflectionService } from './reflection/ReflectionService';
import { SettingsService as CoreSettingsService } from './settings/SettingsService';

// Initialize providers
export const storageProvider = new SQLiteStorageProvider();
export const reflectionProvider = new GatewayReflectionProvider();
export const notificationProvider = new ExpoNotificationProvider();

// Initialize services
export const EventService = new CoreEventService(storageProvider);
export const CommitmentService = new CoreCommitmentService(storageProvider);
export const ReflectionService = new CoreReflectionService(storageProvider, reflectionProvider);
export const SettingsService = new CoreSettingsService(storageProvider);
