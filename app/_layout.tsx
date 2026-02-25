import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Pantalla de Login (Ruta inicial) */}
      <Stack.Screen name="index" /> 
      
      {/* El grupo de Tabs (La app principal) */}
      <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
    </Stack>
  );
}