import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// Permite que el navegador se cierre tras la autenticación
WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  const router = useRouter();

  // Configuración de la solicitud
  const [request, response, promptAsync] = Google.useAuthRequest({
    iosClientId: '',
    androidClientId: '870648777413-ia5sg2jdct62bjkrqup44i336oquo2k5.apps.googleusercontent.com',
    webClientId: '870648777413-t6qf7bbeu3c9m8k0ggf0s6qslcqglc49.apps.googleusercontent.com',
  });

  // Efecto para escuchar la respuesta de Google
  useEffect(() => {
    if (response?.type === 'success') {
      const { authentication } = response;
      console.log("Token de acceso:", authentication.accessToken);
      
      // Aquí normalmente enviarías el token a tu backend
      // Por ahora, navegamos a la App principal
      router.replace('/(tabs)/home');
    }
  }, [response]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Ionicons name="sparkles" size={60} color="#67C090" />
        </View>
        <Text style={styles.title}>Break the cycle</Text>
        <Text style={styles.subtitle}>Tu equilibrio entre estudio y calma.</Text>
      </View>

      <TouchableOpacity 
        style={styles.googleButton} 
        disabled={!request}
        onPress={() => promptAsync().catch((e)=>{
          console.error("Error al iniciar sesión",e);
        })}
      >
        <Ionicons name="logo-google" size={24} color="white" style={{ marginRight: 10 }} />
        <Text style={styles.buttonText}>Continuar con Google</Text>
      </TouchableOpacity>

      <Text style={styles.footerText}>
        Al continuar, aceptas nuestros Términos y Condiciones.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 30,
  },
  header: {
    alignItems: 'center',
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#F3E5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 10,
  },
  googleButton: {
    backgroundColor: '#4285F4', // Color oficial de Google
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});