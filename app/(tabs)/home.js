import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

export default function HomeScreen() {
  const router = useRouter();
  const [selectedMood, setSelectedMood] = useState(null);

  const moods = [
    { emoji: '😢', label: 'Triste', value: 1 },
    { emoji: '😐', label: 'Neutral', value: 2 },
    { emoji: '🙂', label: 'Bien', value: 3 },
    { emoji: '😄', label: 'Genial', value: 4 },
    { emoji: '🔥', label: 'Imparable', value: 5 },
  ];

  const handleMoodSelect = (value) => {
    setSelectedMood(value);
    // Feedback táctil para una mejor experiencia de usuario
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  return (
    <View style={styles.container}>
      
      {/* --- SECCIÓN SUPERIOR: MOOD TRACKER --- */}
      <View style={styles.moodSection}>
        <Text style={styles.sectionTitle}>How do you feel today?</Text>
        <View style={styles.moodContainer}>
          {moods.map((mood) => (
            <TouchableOpacity
              key={mood.value}
              onPress={() => handleMoodSelect(mood.value)}
              style={[
                styles.moodCircle,
                selectedMood === mood.value && styles.moodCircleSelected
              ]}
            >
              <Text style={styles.moodEmoji}>{mood.emoji}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {selectedMood && (
          <Text style={styles.moodStatus}>
            Estado: {moods.find(m => m.value === selectedMood).label}
          </Text>
        )}
      </View>

      {/* --- SECCIÓN CENTRAL: BOTÓN CRONOGRAMA --- */}
      <View style={styles.centerSection}>
        <Pressable 
          style={({ pressed }) => [
            styles.scheduleButton,
            pressed && { opacity: 0.8, transform: [{ scale: 0.98 }] }
          ]}
          onPress={() => router.push('/schedule')}
        >
          <Ionicons name="time-outline" size={28} color="white" style={{ marginRight: 10 }} />
          <Text style={styles.scheduleButtonText}>Create a study schedule</Text>
        </Pressable>
      </View>

      {/* --- BOTÓN FLOTANTE (FAB): CALM BUTTON --- */}
      <TouchableOpacity 
        style={styles.fab}
        onPress={() => router.push('/calm')}
        activeOpacity={0.7}
      >
        <Ionicons name="leaf" size={30} color="white" />
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 20,
  },
  moodSection: {
    marginTop: 20,
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 30,
    fontWeight: '700',
    color: '#333',
    marginBottom: 20,
  },
  moodContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  moodCircle: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  moodCircleSelected: {
    backgroundColor: '#E0DBFF',
    borderWidth: 2,
    borderColor: '#67C090',
  },
  moodEmoji: {
    fontSize: 28,
  },
  moodStatus: {
    marginTop: 15,
    color: '#67C090',
    fontWeight: '600',
  },
  centerSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scheduleButton: {
    backgroundColor: '#67C090',
    flexDirection: 'row',
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#67C090',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  scheduleButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: '#03DAC6', // Color turquesa para "calma"
    width: 65,
    height: 65,
    borderRadius: 32.5,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
});