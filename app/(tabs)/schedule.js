import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

export default function ScheduleScreen() {
  const [task, setTask] = useState('');
  const [time, setTime] = useState('');
  const [schedule, setSchedule] = useState([
    { id: '1', task: 'Matemáticas Avanzadas', time: '08:00 AM', priority: 'Alta' },
    { id: '2', task: 'Diseño de UI/UX', time: '10:30 AM', priority: 'Media' },
  ]);

  const addStudyBlock = () => {
    if (task.length === 0 || time.length === 0) return;

    const newBlock = {
      id: Date.now().toString(),
      task,
      time,
      priority: 'Media',
    };

    setSchedule([...schedule, newBlock]);
    setTask('');
    setTime('');
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardInfo}>
        <Text style={styles.taskText}>{item.task}</Text>
        <View style={styles.timeRow}>
          <Ionicons name="time-outline" size={14} color="#666" />
          <Text style={styles.timeText}>{item.time}</Text>
        </View>
      </View>
      <View style={[styles.priorityBadge, 
        item.priority === 'Alta' ? { backgroundColor: '#FFEBEE' } : { backgroundColor: '#E8F5E9' }
      ]}>
        <Text style={[styles.priorityText, 
          item.priority === 'Alta' ? { color: '#D32F2F' } : { color: '#2E7D32' }
        ]}>{item.priority}</Text>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Mi Cronograma</Text>
        <Text style={styles.subtitle}>Organiza tus bloques de enfoque</Text>
      </View>

      <FlatList
        data={schedule}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={styles.empty}>No hay sesiones programadas</Text>}
      />

      <View style={styles.inputContainer}>
        <TextInput 
          style={styles.input} 
          placeholder="Materia o tarea..." 
          value={task}
          onChangeText={setTask}
        />
        <TextInput 
          style={[styles.input, { width: 100 }]} 
          placeholder="Hora (ej. 2pm)" 
          value={time}
          onChangeText={setTime}
        />
        <TouchableOpacity style={styles.addButton} onPress={addStudyBlock}>
          <Ionicons name="add" size={30} color="white" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  header: { padding: 25, backgroundColor: 'white' },
  title: { fontSize: 26, fontWeight: 'bold', color: '#1A1A1A' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 5 },
  listContent: { padding: 20 },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  taskText: { fontSize: 16, fontWeight: '600', color: '#333' },
  timeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  timeText: { fontSize: 13, color: '#666', marginLeft: 5 },
  priorityBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  priorityText: { fontSize: 12, fontWeight: '700' },
  inputContainer: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    alignItems: 'center'
  },
  input: {
    flex: 1,
    height: 45,
    backgroundColor: '#F0F0F0',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginRight: 10,
  },
  addButton: {
    backgroundColor: '#67C090',
    width: 45,
    height: 45,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },
  empty: { textAlign: 'center', marginTop: 50, color: '#999' }
});