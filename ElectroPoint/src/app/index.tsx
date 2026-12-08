import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/colors';

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => router.replace('/login'), 1800);
    return () => clearTimeout(timer);
  }, []);
  return (
    <View style={styles.container}>
      <View style={styles.glow}><Ionicons name="flash" size={58} color={Colors.secondary} /></View>
      <Text style={styles.brand}>VOLTORA</Text>
      <Text style={styles.tagline}>Power Your World</Text>
      <ActivityIndicator color={Colors.secondary} style={styles.loader} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  glow: { width: 112, height: 112, borderRadius: 56, backgroundColor: 'rgba(255,255,255,0.09)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.14)', alignItems: 'center', justifyContent: 'center', marginBottom: 22 },
  brand: { color: '#fff', fontSize: 38, letterSpacing: 7, fontWeight: '900' },
  tagline: { color: '#CBD5E1', fontSize: 15, letterSpacing: 2, marginTop: 8 },
  loader: { marginTop: 46 },
});
