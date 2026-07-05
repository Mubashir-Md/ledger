import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, useColorScheme, Platform, UIManager } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown, useSharedValue, useAnimatedStyle, withSpring, SlideInUp } from 'react-native-reanimated';
import { ReflectionService, EventService, CommitmentService } from '@/services';
import { Reflection } from '@/db/schema';
import { Colors, Radii, Typography } from '@/constants/theme';
import { Sparkles, ChevronDown, ChevronUp } from 'lucide-react-native';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const LOADING_MESSAGES = [
  "Ledger is reflecting...",
  "Reviewing today's entries...",
  "Connecting your commitments...",
  "Remembering previous reflections..."
];

export default function ReflectionsScreen() {
  const scheme = useColorScheme();
  const colors = Colors[scheme ?? 'light'];
  
  const [reflections, setReflections] = useState<Reflection[]>([]);
  const [isReflecting, setIsReflecting] = useState(false);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const scale = useSharedValue(1);

  useEffect(() => {
    loadReflections();
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isReflecting) {
      interval = setInterval(() => {
        setLoadingMessageIndex(prev => (prev + 1) % LOADING_MESSAGES.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isReflecting]);

  const loadReflections = async () => {
    const data = await ReflectionService.getReflections();
    setReflections(data);
  };

  const handleReflect = async () => {
    setIsReflecting(true);
    setLoadingMessageIndex(0);
    
    try {
      const events = EventService.getEvents();
      const commitments = CommitmentService.getCommitments();

      const newReflection = await ReflectionService.reflect();
      setReflections([newReflection, ...reflections]);
    } catch (e) {
      console.error(e);
      alert("There was a calm interruption. Could not reflect right now.");
    } finally {
      setIsReflecting(false);
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  const buttonAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }]
    };
  });

  const renderCommitmentsList = (title: string, dataJson: string, isHonored: boolean) => {
    let parsed: string[] = [];
    try {
      parsed = JSON.parse(dataJson);
    } catch {
      return null;
    }

    if (parsed.length === 0) return null;

    return (
      <View style={styles.listSection}>
        <Text style={[styles.listTitle, { color: isHonored ? colors.text : colors.muted }]}>
          {title}
        </Text>
        {parsed.map((c, i) => (
          <Text key={i} style={[styles.listItem, { color: colors.text }]}>
            {c}
          </Text>
        ))}
      </View>
    );
  };

  const latestReflection = reflections.length > 0 ? reflections[0] : null;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 100 }]}>
        
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Today's Reflection</Text>
          <Text style={[styles.lastReflected, { color: colors.muted }]}>
            {latestReflection ? `Last reflected: ${new Date(latestReflection.createdAt).toLocaleDateString()} • ${new Date(latestReflection.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : "You haven't reflected yet"}
          </Text>
        </View>

        {!isReflecting ? (
          <Animated.View style={buttonAnimatedStyle}>
            <Pressable 
              style={[styles.primaryCta, { backgroundColor: colors.text }]} 
              onPressIn={() => { scale.value = withSpring(0.96); }}
              onPressOut={() => { scale.value = withSpring(1); }}
              onPress={handleReflect}
            >
              <Sparkles color={colors.background} size={24} strokeWidth={1.5} />
              <Text style={[styles.primaryCtaText, { color: colors.background }]}>Reflect</Text>
            </Pressable>
          </Animated.View>
        ) : (
          <Animated.View entering={FadeIn.duration(400)} style={styles.loadingContainer}>
            <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
              {LOADING_MESSAGES[loadingMessageIndex]}
            </Text>
          </Animated.View>
        )}

        <View style={styles.historyHeader}>
          <Text style={[styles.historyTitle, { color: colors.muted }]}>Reflection History</Text>
        </View>

        {reflections.map((reflection, index) => {
          const isExpanded = expandedId === reflection.id;
          
          return (
            <Animated.View 
              key={reflection.id} 
              entering={SlideInUp.duration(500).delay(index * 100).springify().damping(20)}
              style={[styles.historyCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <Pressable onPress={() => toggleExpand(reflection.id)} style={styles.cardHeader}>
                <View style={styles.cardHeaderLeft}>
                  <Text style={[styles.cardDate, { color: colors.muted }]}>
                    {new Date(reflection.createdAt).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                  </Text>
                  <Text style={[styles.cardTitle, { color: colors.text }]} numberOfLines={isExpanded ? undefined : 1}>
                    {reflection.title}
                  </Text>
                </View>
                {isExpanded ? (
                  <ChevronUp color={colors.muted} size={20} strokeWidth={1.5} />
                ) : (
                  <ChevronDown color={colors.muted} size={20} strokeWidth={1.5} />
                )}
              </Pressable>

              {isExpanded && (
                <Animated.View entering={FadeInDown.duration(300)} style={styles.cardBody}>
                  <Text style={[styles.summaryText, { color: colors.text }]}>
                    {reflection.summary}
                  </Text>
                  
                  <View style={[styles.divider, { backgroundColor: colors.border }]} />

                  <View style={styles.listsContainer}>
                    {renderCommitmentsList('Honored', reflection.honoredCommitments, true)}
                    {renderCommitmentsList('Waiting', reflection.pendingCommitments, false)}
                  </View>
                </Animated.View>
              )}
            </Animated.View>
          );
        })}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 24, paddingTop: 32 },
  
  header: { 
    marginBottom: 48,
    alignItems: 'center',
  },
  headerTitle: { 
    fontSize: Typography.display, 
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 8,
  },
  lastReflected: {
    fontSize: Typography.caption,
    fontFamily: 'Inter_400Regular',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  primaryCta: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 24, 
    borderRadius: Radii.button, 
    gap: 12,
    marginBottom: 64,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  primaryCtaText: { 
    fontFamily: 'Inter_500Medium', 
    fontSize: Typography.heading 
  },

  loadingContainer: { 
    paddingVertical: 32, 
    alignItems: 'center', 
    justifyContent: 'center',
    marginBottom: 64,
  },
  loadingText: { 
    fontFamily: 'Inter_400Regular', 
    fontSize: Typography.body,
    fontStyle: 'italic',
  },

  historyHeader: {
    marginBottom: 24,
  },
  historyTitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: Typography.caption,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },

  historyCard: { 
    borderRadius: Radii.card,
    borderWidth: 1,
    marginBottom: 16,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
  },
  cardHeaderLeft: {
    flex: 1,
    paddingRight: 16,
  },
  cardDate: {
    fontFamily: 'Inter_500Medium',
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  cardTitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: Typography.subheading,
  },

  cardBody: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  summaryText: { 
    fontFamily: 'Inter_400Regular', 
    fontSize: Typography.body, 
    lineHeight: 28,
    marginBottom: 24,
    marginTop: 8,
  },
  divider: {
    height: 1,
    width: 40,
    marginBottom: 24,
  },
  listsContainer: {
    gap: 24,
  },
  listSection: {},
  listTitle: { 
    fontFamily: 'Inter_500Medium', 
    fontSize: Typography.caption, 
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  listItem: {
    fontFamily: 'Inter_400Regular',
    fontSize: Typography.body,
    lineHeight: 28,
    marginBottom: 4,
  },
});
