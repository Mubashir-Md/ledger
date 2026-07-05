import { IndexedDBStorageProvider } from '@/providers/storage/IndexedDBStorageProvider';
import { GatewayReflectionProvider } from '@/providers/reflection/GatewayReflectionProvider';
import { WebNotificationProvider } from '@/providers/notification/WebNotificationProvider';

import { EventService as EventServiceImpl } from './ledger/EventService';
import { CommitmentService as CommitmentServiceImpl } from './commitments/CommitmentService';
import { ReflectionService as ReflectionServiceImpl } from './reflection/ReflectionService';
import { SettingsService as SettingsServiceImpl } from './settings/SettingsService';

// 1. Initialize Providers
const storageProvider = new IndexedDBStorageProvider();
const reflectionProvider = new GatewayReflectionProvider();
const notificationProvider = new WebNotificationProvider();

// 2. Initialize and Export Services (Singletons)
export const EventService = new EventServiceImpl(storageProvider);
export const CommitmentService = new CommitmentServiceImpl(storageProvider);
export const ReflectionService = new ReflectionServiceImpl(storageProvider, reflectionProvider);
export const SettingsService = new SettingsServiceImpl(storageProvider);
export const NotificationService = notificationProvider;
