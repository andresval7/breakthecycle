import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function JournalScreen() {
  const [note, setNote] = useState('');
  
  // Datos de ejemplo que vendrían de la base de datos (conectados con Home)
  const [history] = useState([
    { id: '1', date: '23 Feb', mood: '🔥', label: 'Imparable' },
    { id: '2', date: '22 Feb', mood: '😄', label: 'Genial' },
    { id: '3', date: '21 Feb', mood: '😐', label: 'Neutral' },
  ]);

  const saveJournalEntry = () => {
    // Lógica para guardar la nota del diario
    alert('Entrada guardada en tu diario');
    setNote('');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Tu Diario Personal</Text>
        <Text style={styles.subtitle}>Reflexiona sobre tu progreso</Text>
      </View>

      {/* REGISTRO DE ESTADOS DE ÁNIMO (Conectado con Home) */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Registro de Ánimo Reciente</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.historyScroll}>
          {history.map((item) => (
            <View key={item.id} style={styles.moodCard}>
              <Text style={styles.dateText}>{item.date}</Text>
              <Text style={styles.moodEmoji}>{item.mood}</Text>
              <Text style={styles.moodLabel}>{item.label}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* ENTRADA DEL DIARIO */}
      <View style={styles.journalSection}>
        <Text style={styles.sectionTitle}>¿Qué tienes en mente hoy?</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Escribe aquí tus pensamientos, logros o retos del día..."
          multiline
          numberOfLines={10}
          value={note}
          onChangeText={setNote}
          textAlignVertical="top"
        />
        <TouchableOpacity style={styles.saveButton} onPress={saveJournalEntry}>
          <Ionicons name="save-outline" size={20} color="white" />
          <Text style={styles.saveButtonText}>Guardar Entrada</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { padding: 25, backgroundColor: '#F8F4FF' },
  title: { fontSize: 26, fontWeight: 'bold', color: '#4A148C' },
  subtitle: { fontSize: 14, color: '#7B1FA2', marginTop: 5 },
  section: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#333', marginBottom: 15 },
  historyScroll: { flexDirection: 'row' },
  moodCard: {
    backgroundColor: 'white',
    width: 100,
    height: 120,
    borderRadius: 20,
    padding: 15,
    marginRight: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F0F0F0',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
  },
  dateText: { fontSize: 12, color: '#999', marginBottom: 5 },
  moodEmoji: { fontSize: 30, marginBottom: 5 },
  moodLabel: { fontSize: 12, fontWeight: '600', color: '#4A148C' },
  journalSection: { padding: 20 },
  textArea: {
    backgroundColor: '#F9F9F9',
    borderRadius: 15,
    padding: 15,
    fontSize: 16,
    color: '#333',
    minHeight: 150,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  saveButton: {
    backgroundColor: '#6200EE',
    flexDirection: 'row',
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonText: { color: 'white', fontWeight: 'bold', marginLeft: 10, fontSize: 16 }
});