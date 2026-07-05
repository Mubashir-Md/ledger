export interface NotificationProvider {
  requestPermissions(): Promise<boolean>;
  scheduleReflectionReminders(schedule: string[]): Promise<void>;
}
