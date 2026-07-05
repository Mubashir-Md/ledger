import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';
import { EventService } from '@/services';
import { Event } from '@/db/schema';
import { Colors, Typography } from '@/constants/theme';

const groupEventsByDay = (events: Event[]) => {
  const groups: Record<string, Event[]> = {};
  
  events.forEach(event => {
    const dateStr = new Date(event.createdAt).toLocaleDateString(undefined, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    
    if (!groups[dateStr]) {
      groups[dateStr] = [];
    }
    groups[dateStr].push(event);
  });

  return Object.keys(groups).map(date => ({
    date,
    data: groups[date].sort((a, b) => b.createdAt - a.createdAt)
  }));
};

export default function TimelineScreen() {
  const scheme = useColorScheme();
  const colors = Colors[scheme ?? 'light'];
  
  const [groupedEvents, setGroupedEvents] = useState<{ date: string, data: Event[] }[]>([]);

  useEffect(() => {
    loadTimeline();
  }, []);

  const loadTimeline = async () => {
    const events = await EventService.getEvents();
    setGroupedEvents(groupEventsByDay(events));
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={groupedEvents}
        keyExtractor={item => item.date}
        contentContainerStyle={[styles.listContent, { paddingBottom: 100 }]} // Tab bar clearance
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Timeline</Text>
            <Text style={[styles.headerSub, { color: colors.muted }]}>Your recorded history</Text>
          </View>
        }
        ListEmptyComponent={
          <Animated.View entering={FadeIn.duration(400)} style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              Every meaningful journey begins with one recorded moment.
            </Text>
          </Animated.View>
        }
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeIn.duration(400).delay(index * 100)} style={styles.dayGroup}>
            <Text style={[styles.dateLabel, { color: colors.textSecondary }]}>{item.date}</Text>
            
            <View style={styles.eventsWrapper}>
              {item.data.map((event, i) => {
                const isLast = i === item.data.length - 1;
                return (
                  <View key={event.id} style={styles.eventItem}>
                    <View style={styles.timelineNodeContainer}>
                      <View style={[styles.timelineDot, { backgroundColor: colors.muted, borderColor: colors.background }]} />
                      {!isLast && <View style={[styles.timelineLine, { backgroundColor: colors.border }]} />}
                    </View>
                    
                    <View style={styles.eventContent}>
                      <Text style={[styles.eventText, { color: colors.text }]}>{event.rawText}</Text>
                      <Text style={[styles.timeLabel, { color: colors.muted }]}>
                        {new Date(event.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </Animated.View>
        )}
      />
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
  headerTitle: { 
    fontFamily: 'Inter_600SemiBold',
    fontSize: Typography.display,
  },
  headerSub: { 
    fontFamily: 'Inter_400Regular',
    fontSize: Typography.body,
    marginTop: 8,
  },
  listContent: { 
    paddingBottom: 40 
  },
  emptyContainer: {
    paddingHorizontal: 32,
    paddingTop: 64,
  },
  emptyText: { 
    fontFamily: 'Inter_400Regular',
    fontSize: Typography.subheading,
    textAlign: 'left',
    lineHeight: 28,
  },
  dayGroup: { 
    paddingHorizontal: 24,
    marginBottom: 40,
  },
  dateLabel: { 
    fontFamily: 'Inter_500Medium',
    fontSize: Typography.subheading,
    marginBottom: 24,
  },
  eventsWrapper: {
    marginLeft: 8, // slight offset for the line
  },
  eventItem: { 
    flexDirection: 'row', 
    minHeight: 64,
  },
  timelineNodeContainer: { 
    width: 24, 
    alignItems: 'center', 
  },
  timelineDot: { 
    width: 8, 
    height: 8, 
    borderRadius: 4, 
    marginTop: 6, // align with first line of text
    zIndex: 1,
  },
  timelineLine: { 
    position: 'absolute', 
    width: 1, 
    top: 14, 
    bottom: -10,
  },
  eventContent: { 
    flex: 1, 
    paddingLeft: 24,
    paddingBottom: 32, // space between events
  },
  eventText: { 
    fontFamily: 'Inter_400Regular',
    fontSize: Typography.body,
    lineHeight: 24,
    marginBottom: 4,
  },
  timeLabel: { 
    fontFamily: 'Inter_400Regular',
    fontSize: Typography.caption,
  },
});
