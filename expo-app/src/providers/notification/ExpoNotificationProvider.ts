import * as Notifications from 'expo-notifications';
import { NotificationProvider } from './NotificationProvider';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

const MESSAGES = [
  "Your ledger is ready.",
  "It's a good moment to reflect.",
  "You've recorded today. Take a quiet minute to reflect."
];

export class ExpoNotificationProvider implements NotificationProvider {
  async requestPermissions(): Promise<boolean> {
    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  }

  async scheduleReflectionReminders(schedule: string[]): Promise<void> {
    // Clear existing
    await Notifications.cancelAllScheduledNotificationsAsync();

    if (schedule.includes('manual')) {
      return; // Do not schedule anything
    }

    const hasPermission = await this.requestPermissions();
    if (!hasPermission) return;

    // Morning: 9:00 AM, Afternoon: 2:00 PM, Evening: 7:00 PM, Night: 10:00 PM
    const timeMap: Record<string, { hour: number; minute: number }> = {
      morning: { hour: 9, minute: 0 },
      afternoon: { hour: 14, minute: 0 },
      evening: { hour: 19, minute: 0 },
      night: { hour: 22, minute: 0 },
    };

    for (const time of schedule) {
      if (timeMap[time]) {
        const randomMessage = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
        
        await Notifications.scheduleNotificationAsync({
          content: {
            title: 'Reflection',
            body: randomMessage,
            sound: false,
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DAILY,
            hour: timeMap[time].hour,
            minute: timeMap[time].minute,
          },
        });
      }
    }
  }
}
