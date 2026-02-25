import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true, // Muestra el título de la pantalla arriba
        tabBarActiveTintColor: '#6200EE', // Color morado moderno
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          height: 65,
          paddingBottom: 10,
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
        },
      }}
    >
      {/* 1. Pantalla Principal (Home) */}
      <Tabs.Screen
        name="home"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />

      {/* 2. Cronograma (Study Schedule) */}
      <Tabs.Screen
        name="schedule"
        options={{
          title: 'Cronograma',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar-outline" size={size} color={color} />
          ),
        }}
      />

      {/* 3. Calm Button Screen */}
      <Tabs.Screen
        name="calm"
        options={{
          title: 'Calma',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="leaf-outline" size={size} color={color} />
          ),
        }}
      />

      {/* 4. Journal Screen */}
      <Tabs.Screen
        name="journal"
        options={{
          title: 'Diario',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}