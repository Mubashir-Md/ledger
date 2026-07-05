import React, { useState, useEffect } from 'react';
import { View, TextInput, FlatList, Text, StyleSheet, Pressable, KeyboardAvoidingView, Platform, useColorScheme, Keyboard } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Send } from 'lucide-react-native';
import Animated, { FadeInUp, FadeIn } from 'react-native-reanimated';
import { EventService } from '@/services';
import { Event } from '@/db/schema';
import { Colors, Radii, Typography } from '@/constants/theme';

type ChatMessage = {
  id: string;
  text: string;
  isUser: boolean;
};

export default function LedgerScreen() {
  const scheme = useColorScheme();
  const colors = Colors[scheme ?? 'light'];
  const insets = useSafeAreaInsets();
  
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    loadEvents();
    
    // Keyboard listeners for smooth padding adjustment
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    
    const showSub = Keyboard.addListener(showEvent, () => setKeyboardVisible(true));
    const hideSub = Keyboard.addListener(hideEvent, () => setKeyboardVisible(false));
    
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const loadEvents = async () => {
    const savedEvents = await EventService.getEvents();
    const formatted: ChatMessage[] = savedEvents.reverse().map(e => ({
      id: e.id,
      text: e.rawText,
      isUser: true,
    }));
    setMessages(formatted);
  };

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userText = inputText.trim();

    try {
      const newEvent = await EventService.createEvent(userText, 'text');

      const userMsg: ChatMessage = {
        id: newEvent.id,
        text: newEvent.rawText,
        isUser: true,
      };

      const botMsg: ChatMessage = {
        id: Date.now().toString() + '_bot',
        text: 'Recorded in today\'s ledger.',
        isUser: false,
      };

      setMessages(prev => [...prev, userMsg, botMsg]);
      setInputText('');
    } catch (e) {
      console.error("Failed to save event:", e);
      alert("Failed to save event to database.");
    }
  };

  const renderItem = ({ item }: { item: ChatMessage }) => {
    return (
      <Animated.View 
        entering={FadeInUp.duration(350).springify().damping(20).stiffness(90)}
        style={[
          styles.messageBubble, 
          item.isUser 
            ? [styles.userBubble, { backgroundColor: colors.surface, borderColor: colors.border }] 
            : [styles.botBubble]
        ]}
      >
        <Text style={[
          styles.messageText, 
          item.isUser 
            ? [styles.userText, { color: colors.text }] 
            : [styles.botText, { color: colors.muted }]
        ]}>
          {item.text}
        </Text>
      </Animated.View>
    );
  };

  const renderEmpty = () => (
    <Animated.View entering={FadeIn.duration(600)} style={styles.emptyState}>
      <Text style={[styles.emptyDate, { color: colors.muted }]}>
        {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
      </Text>
      <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
        A quiet space for your thoughts.
      </Text>
    </Animated.View>
  );

  // When keyboard is visible, we don't need the massive bottom padding for the tab bar.
  const tabBarClearance = Platform.OS === 'ios' ? 85 : 70;
  const bottomPadding = isKeyboardVisible 
    ? (Platform.OS === 'ios' ? 16 : 24) // Just a little breathing room above keyboard
    : Math.max(insets.bottom, 24) + tabBarClearance;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top']}>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {messages.length === 0 ? (
          <View style={styles.emptyContainer}>
            {renderEmpty()}
          </View>
        ) : (
          <FlatList
            style={{ flex: 1 }}
            data={messages}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            contentContainerStyle={[
              styles.listContent, 
              { paddingBottom: tabBarClearance + 40 } // List scroll clearance
            ]}
          />
        )}
        
        {/* Relative positioned input wrapper at the bottom of the flex container */}
        <View style={[
          styles.inputWrapper, 
          { 
            backgroundColor: colors.background, 
            paddingBottom: bottomPadding,
            paddingTop: 16,
          }
        ]}>
          <View style={[
            styles.inputContainer, 
            { backgroundColor: colors.surface, borderColor: colors.border }
          ]}>
            <TextInput
              style={[styles.input, { color: colors.text }]}
              value={inputText}
              onChangeText={setInputText}
              placeholder="Record a thought..."
              placeholderTextColor={colors.muted}
              selectionColor={colors.accent}
              multiline
              maxLength={500}
            />
            <Pressable 
              style={[styles.sendButton, inputText.trim().length > 0 ? { opacity: 1 } : { opacity: 0.3 }]} 
              onPress={handleSend}
            >
              <Send color={colors.text} size={20} strokeWidth={1.5} />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1, justifyContent: 'space-between' },
  
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emptyState: {
    alignItems: 'flex-start',
    marginTop: -100, // Shift slightly above center
  },
  emptyDate: {
    fontFamily: 'Inter_500Medium',
    fontSize: Typography.caption,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  emptyText: {
    fontFamily: 'Inter_400Regular',
    fontSize: Typography.heading,
    lineHeight: 32,
  },
  
  listContent: {
    paddingHorizontal: 24,
    paddingTop: 40,
    gap: 24,
  },
  messageBubble: {
    maxWidth: '85%',
    padding: 16,
    borderRadius: Radii.card,
  },
  userBubble: {
    alignSelf: 'flex-end',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.02,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 1,
  },
  botBubble: {
    alignSelf: 'flex-start',
    backgroundColor: 'transparent',
    padding: 0,
    marginTop: -12, 
    marginBottom: 8,
  },
  messageText: {
    fontFamily: 'Inter_400Regular',
    fontSize: Typography.body,
    lineHeight: 24,
  },
  userText: {},
  botText: {
    fontSize: Typography.caption,
  },
  
  inputWrapper: {
    paddingHorizontal: 24,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: Radii.input,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: -2 },
    elevation: 2,
    minHeight: 56,
    maxHeight: 120,
  },
  input: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: Typography.body,
    marginRight: 12,
    paddingTop: 0,
    paddingBottom: 0,
  },
  sendButton: {
    padding: 8,
    justifyContent: 'center',
  },
});
