import { NotificationProvider } from './NotificationProvider';

export class WebNotificationProvider implements NotificationProvider {
  async requestPermissions(): Promise<boolean> {
    if (!('Notification' in window)) return false;
    if (Notification.permission === 'granted') return true;
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  async scheduleReflectionReminders(schedule: string[]): Promise<void> {
    // No-op for now as requested by user to save hackathon time
    console.log('Mocked scheduleReflectionReminders:', schedule);
  }

  async cancelAllReminders(): Promise<void> {
    console.log('Mocked cancelAllReminders');
  }
}
