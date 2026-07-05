import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, useColorScheme, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radii, Typography } from '@/constants/theme';
import { Palette, HardDrive, Shield, Cpu, Info, ChevronRight, Bell } from 'lucide-react-native';
import { SettingsService, notificationProvider as NotificationService } from '@/services';

type SettingItemProps = {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  rightElement?: React.ReactNode;
  onPress?: () => void;
  isLast?: boolean;
};

const SCHEDULE_OPTIONS = [
  { id: 'morning', label: 'Morning' },
  { id: 'afternoon', label: 'Afternoon' },
  { id: 'evening', label: 'Evening' },
  { id: 'night', label: 'Night' },
];

export default function SettingsScreen() {
  const scheme = useColorScheme();
  const colors = Colors[scheme ?? 'light'];

  const [schedule, setSchedule] = useState<string[]>([]);
  const [isManual, setIsManual] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const saved = await SettingsService.getSetting('reflection_schedule', '["evening"]');
    try {
      const parsed = JSON.parse(saved);
      if (parsed.includes('manual')) {
        setIsManual(true);
        setSchedule([]);
      } else {
        setIsManual(false);
        setSchedule(parsed);
      }
    } catch {
      setSchedule(['evening']);
    }
  };

  const saveSettings = async (newSchedule: string[], manual: boolean) => {
    const toSave = manual ? ['manual'] : newSchedule;
    await SettingsService.setSetting('reflection_schedule', JSON.stringify(toSave));
    await NotificationService.scheduleReflectionReminders(toSave);
  };

  const toggleOption = (id: string) => {
    if (isManual) return;
    
    let newSchedule = [...schedule];
    if (newSchedule.includes(id)) {
      newSchedule = newSchedule.filter(x => x !== id);
    } else {
      newSchedule.push(id);
    }
    
    // If all are unselected, default back to evening or manual
    if (newSchedule.length === 0) {
      newSchedule = ['evening'];
    }
    
    setSchedule(newSchedule);
    saveSettings(newSchedule, false);
  };

  const toggleManual = (value: boolean) => {
    setIsManual(value);
    if (value) {
      setSchedule([]);
      saveSettings([], true);
    } else {
      const defaultSchedule = ['evening'];
      setSchedule(defaultSchedule);
      saveSettings(defaultSchedule, false);
    }
  };

  const SettingItem = ({ icon, title, subtitle, rightElement, onPress, isLast }: SettingItemProps) => (
    <Pressable 
      style={[
        styles.settingItem, 
        !isLast && { borderBottomWidth: 1, borderBottomColor: colors.border }
      ]}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.settingIconContainer}>
        {icon}
      </View>
      <View style={styles.settingTextContainer}>
        <Text style={[styles.settingTitle, { color: colors.text }]}>{title}</Text>
        {subtitle && <Text style={[styles.settingSubtitle, { color: colors.muted }]}>{subtitle}</Text>}
      </View>
      <View style={styles.settingRightContainer}>
        {rightElement || <ChevronRight color={colors.muted} size={20} strokeWidth={1.5} />}
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Settings</Text>
      </View>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 100 }]}>
        
        <Text style={[styles.sectionTitle, { color: colors.muted }]}>PREFERENCES</Text>
        <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <SettingItem 
            icon={<Palette color={colors.textSecondary} size={22} strokeWidth={1.5} />}
            title="Appearance"
            subtitle="Match system default"
            isLast
          />
        </View>

        <Text style={[styles.sectionTitle, { color: colors.muted }]}>REFLECTION SCHEDULE</Text>
        <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border, padding: 16 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 24 }}>
            <Bell color={colors.textSecondary} size={22} strokeWidth={1.5} style={{ marginRight: 16 }} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.settingTitle, { color: colors.text }]}>Manual Only</Text>
              <Text style={[styles.settingSubtitle, { color: colors.muted }]}>Never send reminders</Text>
            </View>
            <Switch 
              value={isManual} 
              onValueChange={toggleManual} 
              trackColor={{ false: colors.border, true: colors.text }}
              thumbColor={colors.background}
            />
          </View>

          <Text style={[styles.label, { color: colors.textSecondary }]}>Scheduled Times</Text>
          <View style={styles.chipsRow}>
            {SCHEDULE_OPTIONS.map(opt => {
              const isActive = schedule.includes(opt.id) && !isManual;
              return (
                <Pressable 
                  key={opt.id} 
                  disabled={isManual}
                  style={[
                    styles.chip, 
                    { 
                      backgroundColor: isActive ? colors.text : 'transparent',
                      borderColor: isActive ? colors.text : colors.border,
                      opacity: isManual ? 0.3 : 1
                    }
                  ]}
                  onPress={() => toggleOption(opt.id)}
                >
                  <Text style={[
                    styles.chipText, 
                    { color: isActive ? colors.background : colors.textSecondary }
                  ]}>
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.muted }]}>DATA & PRIVACY</Text>
        <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <SettingItem 
            icon={<HardDrive color={colors.textSecondary} size={22} strokeWidth={1.5} />}
            title="Storage"
            subtitle="Local SQLite (Offline)"
          />
          <SettingItem 
            icon={<Shield color={colors.textSecondary} size={22} strokeWidth={1.5} />}
            title="Privacy"
            subtitle="Everything stays on device"
            isLast
          />
        </View>

        <Text style={[styles.sectionTitle, { color: colors.muted }]}>INTELLIGENCE</Text>
        <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <SettingItem 
            icon={<Cpu color={colors.textSecondary} size={22} strokeWidth={1.5} />}
            title="Local AI Models"
            subtitle="Coming soon"
            rightElement={<Switch value={false} disabled />}
            isLast
          />
        </View>

        <Text style={[styles.sectionTitle, { color: colors.muted }]}>ABOUT</Text>
        <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <SettingItem 
            icon={<Info color={colors.textSecondary} size={22} strokeWidth={1.5} />}
            title="About Ledger"
            subtitle="Version 1.0.0"
            rightElement={<Text style={{ color: colors.muted, fontFamily: 'Inter_400Regular' }}>MVP</Text>}
            isLast
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { 
    paddingHorizontal: 24, 
    paddingTop: 32,
    paddingBottom: 24,
  },
  headerTitle: { fontSize: Typography.display, fontFamily: 'Inter_600SemiBold' },
  
  content: { paddingHorizontal: 24, paddingTop: 8 },
  
  sectionTitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    letterSpacing: 1.5,
    marginBottom: 8,
    marginLeft: 16,
    marginTop: 24,
  },
  sectionCard: {
    borderRadius: Radii.card,
    borderWidth: 1,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  settingIconContainer: {
    width: 32,
    alignItems: 'flex-start',
  },
  settingTextContainer: {
    flex: 1,
    paddingRight: 16,
  },
  settingTitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: Typography.body,
  },
  settingSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: Typography.caption,
    marginTop: 2,
  },
  settingRightContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  label: { 
    fontFamily: 'Inter_500Medium', 
    fontSize: Typography.caption, 
    textTransform: 'uppercase', 
    letterSpacing: 1, 
    marginBottom: 12 
  },
  chipsRow: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 12 
  },
  chip: { 
    paddingHorizontal: 16, 
    paddingVertical: 8, 
    borderRadius: Radii.button, 
    borderWidth: 1 
  },
  chipText: { 
    fontFamily: 'Inter_500Medium', 
    fontSize: Typography.body 
  },
});
