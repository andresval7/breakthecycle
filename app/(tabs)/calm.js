import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Animated, Linking, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

export default function CalmScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [breathingText, setBreathingText] = useState('Inhala');
  
  // Animación para el círculo de respiración
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const breatheAnimation = () => {
      // Inhala
      setBreathingText('Inhala');
      Animated.timing(scaleAnim, {
        toValue: 1.5,
        duration: 4000,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) {
          // Exhala
          setBreathingText('Exhala');
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 4000,
            useNativeDriver: true,
          }).start(() => breatheAnimation());
        }
      });
    };

    breatheAnimation();
  }, []);

  const makeCall = () => {
    const phoneNumber = 'tel:123456789'; // Reemplaza con el número real
    Linking.openURL(phoneNumber);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calm break</Text>
      
      {/* EJERCICIO DE RESPIRACIÓN */}
      <View style={styles.breathingContainer}>
        <Animated.View style={[styles.circle, { transform: [{ scale: scaleAnim }] }]}>
          <View style={styles.innerCircle} />
        </Animated.View>
        <Text style={styles.breathingText}>{breathingText}</Text>
      </View>

      {/* BOTONES DE AYUDA */}
      <View style={styles.helpContainer}>
        <TouchableOpacity 
          style={[styles.helpButton, { backgroundColor: '#6200EE' }]} 
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            setModalVisible(true);
          }}
        >
          <Ionicons name="videocam-outline" size={24} color="white" />
          <Text style={styles.buttonText}>Calm techniques - Video tutorials</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.helpButton, { backgroundColor: '#E91E63' }]} 
          onPress={makeCall}
        >
          <Ionicons name="call-outline" size={24} color="white" />
          <Text style={styles.buttonText}>Emergency call</Text>
        </TouchableOpacity>
      </View>

      {/* MODAL DE VIDEOS */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Técnicas de Relajación</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={28} color="#333" />
              </TouchableOpacity>
            </View>
            
            <ScrollView showsVerticalScrollIndicator={false}>
              {[1, 2, 3].map((i) => (
                <View key={i} style={styles.videoPlaceholder}>
                  <Ionicons name="play-circle" size={40} color="#6200EE" />
                  <Text style={styles.videoText}>Video Técnica #{i}: Respiración {i === 1 ? 'Diafragmática' : '4-7-8'}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E0F2F1', alignItems: 'center', justifyContent: 'space-around', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#004D40', marginTop: 40 },
  breathingContainer: { alignItems: 'center', justifyContent: 'center' },
  circle: { width: 150, height: 150, borderRadius: 75, backgroundColor: 'rgba(0, 150, 136, 0.2)', justifyContent: 'center', alignItems: 'center' },
  innerCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#009688' },
  breathingText: { marginTop: 40, fontSize: 24, fontWeight: '600', color: '#004D40', letterSpacing: 2 },
  helpContainer: { width: '100%', gap: 15 },
  helpButton: { flexDirection: 'row', padding: 18, borderRadius: 15, alignItems: 'center', justifyContent: 'center', elevation: 3 },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold', marginLeft: 10 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: 'white', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 25, height: '60%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  modalTitle: { fontSize: 20, fontWeight: 'bold' },
  videoPlaceholder: { height: 100, backgroundColor: '#F5F5F5', borderRadius: 15, marginBottom: 15, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20 },
  videoText: { marginLeft: 15, fontWeight: '500', flex: 1 }
});