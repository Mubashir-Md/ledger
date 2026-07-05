import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Modal, TextInput, Alert, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { CommitmentService } from '@/services';
import { Commitment } from '@/db/schema';
import { Colors, Radii, Typography } from '@/constants/theme';
import { Plus, X } from 'lucide-react-native';

type Frequency = Commitment['frequency'];
const FREQUENCIES: Frequency[] = ['yearly', 'monthly', 'weekly', 'daily'];

export default function CommitmentsScreen() {
  const scheme = useColorScheme();
  const colors = Colors[scheme ?? 'light'];
  
  const [commitments, setCommitments] = useState<Commitment[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  
  // Form State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [frequency, setFrequency] = useState<Frequency>('daily');

  useEffect(() => {
    loadCommitments();
  }, []);

  const loadCommitments = async () => {
    setCommitments(await CommitmentService.getCommitments());
  };

  const openCreateModal = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setFrequency('daily');
    setModalVisible(true);
  };

  const openEditModal = (commitment: Commitment) => {
    setEditingId(commitment.id);
    setTitle(commitment.title);
    setDescription(commitment.description);
    setFrequency(commitment.frequency);
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Required', 'A title is needed for your commitment.');
      return;
    }

    if (editingId) {
      await CommitmentService.updateCommitment(editingId, title, description, frequency);
    } else {
      await CommitmentService.createCommitment(title, description, frequency);
    }

    setModalVisible(false);
    await loadCommitments();
  };

  const handleDelete = (id: string) => {
    Alert.alert('Release', 'Are you sure you want to let go of this commitment?', [
      { text: 'Keep', style: 'cancel' },
      { 
        text: 'Release', 
        style: 'destructive',
        onPress: async () => {
          await CommitmentService.deleteCommitment(id);
          await loadCommitments();
        }
      }
    ]);
  };

  // Group by frequency
  const grouped = FREQUENCIES.map(freq => ({
    frequency: freq,
    data: commitments.filter(c => c.frequency === freq)
  })).filter(group => group.data.length > 0);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={grouped}
        keyExtractor={item => item.frequency}
        contentContainerStyle={[styles.list, { paddingBottom: 100 }]}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Commitments</Text>
            <Pressable onPress={openCreateModal} style={styles.iconBtn}>
              <Plus color={colors.text} size={28} strokeWidth={1.5} />
            </Pressable>
          </View>
        }
        ListEmptyComponent={
          <Animated.View entering={FadeIn.duration(400)} style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              Every meaningful journey begins with one recorded moment. Add your first commitment.
            </Text>
          </Animated.View>
        }
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeIn.duration(400).delay(index * 100)} style={styles.section}>
            <Text style={[styles.sectionHeader, { color: colors.muted }]}>
              {item.frequency.charAt(0).toUpperCase() + item.frequency.slice(1)}
            </Text>
            
            {item.data.map((commitment) => (
              <Pressable 
                key={commitment.id} 
                onPress={() => openEditModal(commitment)}
                style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
              >
                <Text style={[styles.cardTitle, { color: colors.text }]}>{commitment.title}</Text>
                {commitment.description ? (
                  <Text style={[styles.cardDesc, { color: colors.textSecondary }]}>{commitment.description}</Text>
                ) : null}
              </Pressable>
            ))}
          </Animated.View>
        )}
      />

      <Modal visible={modalVisible} animationType="slide" presentationStyle="formSheet">
        <View style={[styles.modalContainer, { backgroundColor: colors.background }]}>
          <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
            <Pressable onPress={() => setModalVisible(false)} style={styles.iconBtn}>
              <X color={colors.text} size={24} strokeWidth={1.5} />
            </Pressable>
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              {editingId ? 'Edit Commitment' : 'New Commitment'}
            </Text>
            <View style={{ width: 24 }} /> {/* Balance */}
          </View>

          <View style={styles.form}>
            <TextInput 
              style={[styles.input, styles.inputLarge, { color: colors.text, borderBottomColor: colors.border }]} 
              value={title} 
              onChangeText={setTitle} 
              placeholder="What are you committing to?" 
              placeholderTextColor={colors.muted}
            />

            <TextInput 
              style={[styles.input, { color: colors.text, borderBottomColor: colors.border }]} 
              value={description} 
              onChangeText={setDescription} 
              multiline 
              placeholder="Why is this important? (Optional)" 
              placeholderTextColor={colors.muted}
            />

            <Text style={[styles.label, { color: colors.textSecondary }]}>Frequency</Text>
            <View style={styles.freqRow}>
              {FREQUENCIES.map(f => {
                const isActive = frequency === f;
                return (
                  <Pressable 
                    key={f} 
                    style={[
                      styles.freqChip, 
                      { 
                        backgroundColor: isActive ? colors.text : 'transparent',
                        borderColor: isActive ? colors.text : colors.border
                      }
                    ]}
                    onPress={() => setFrequency(f)}
                  >
                    <Text style={[
                      styles.freqText, 
                      { color: isActive ? colors.background : colors.textSecondary }
                    ]}>
                      {f.charAt(0).toUpperCase() + f.slice(1)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.modalActions}>
              {editingId && (
                <Pressable onPress={() => handleDelete(editingId)} style={styles.deleteBtn}>
                  <Text style={[styles.deleteBtnText, { color: colors.danger }]}>Release Commitment</Text>
                </Pressable>
              )}
              
              <Pressable 
                style={[
                  styles.saveBtn, 
                  { backgroundColor: title.trim() ? colors.text : colors.border }
                ]} 
                onPress={handleSave}
              >
                <Text style={[
                  styles.saveBtnText, 
                  { color: title.trim() ? colors.background : colors.muted }
                ]}>Save</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 24, 
    paddingTop: 32,
    paddingBottom: 24,
  },
  headerTitle: { fontSize: Typography.display, fontFamily: 'Inter_600SemiBold' },
  iconBtn: { padding: 8, margin: -8 },
  list: { paddingBottom: 40 },
  
  emptyContainer: { paddingHorizontal: 32, paddingTop: 64 },
  emptyText: { fontFamily: 'Inter_400Regular', fontSize: Typography.subheading, lineHeight: 28 },
  
  section: { marginBottom: 32, paddingHorizontal: 24 },
  sectionHeader: { fontFamily: 'Inter_400Regular', fontSize: Typography.caption, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 16 },
  
  card: { padding: 24, borderRadius: Radii.card, marginBottom: 16, borderWidth: 1 },
  cardTitle: { fontFamily: 'Inter_500Medium', fontSize: Typography.subheading, marginBottom: 8 },
  cardDesc: { fontFamily: 'Inter_400Regular', fontSize: Typography.body, lineHeight: 24 },

  modalContainer: { flex: 1 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 24, borderBottomWidth: 1 },
  modalTitle: { fontFamily: 'Inter_600SemiBold', fontSize: Typography.subheading },
  
  form: { padding: 24 },
  input: { fontFamily: 'Inter_400Regular', fontSize: Typography.body, borderBottomWidth: 1, paddingVertical: 16, marginBottom: 24 },
  inputLarge: { fontSize: Typography.heading, fontFamily: 'Inter_500Medium' },
  
  label: { fontFamily: 'Inter_500Medium', fontSize: Typography.caption, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16, marginTop: 16 },
  freqRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  freqChip: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: Radii.button, borderWidth: 1 },
  freqText: { fontFamily: 'Inter_500Medium', fontSize: Typography.body },

  modalActions: { marginTop: 48, gap: 16 },
  saveBtn: { padding: 18, borderRadius: Radii.button, alignItems: 'center' },
  saveBtnText: { fontFamily: 'Inter_600SemiBold', fontSize: Typography.body },
  deleteBtn: { padding: 18, alignItems: 'center' },
  deleteBtnText: { fontFamily: 'Inter_500Medium', fontSize: Typography.body },
});
