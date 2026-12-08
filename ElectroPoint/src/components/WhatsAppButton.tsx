import React from 'react';
import { Alert, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePathname } from 'expo-router';
import * as Linking from 'expo-linking';

const whatsappUrl = 'https://wa.me/919347893134';
const tabRoutes = ['/home', '/categories', '/wishlist', '/cart', '/profile', '/products'];

export function WhatsAppButton() {
  const pathname = usePathname();

  if (pathname === '/') return null;

  const openWhatsApp = async () => {
    try {
      await Linking.openURL(whatsappUrl);
    } catch {
      Alert.alert('Unable to open WhatsApp', 'Please try opening the chat again.');
    }
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Chat with us on WhatsApp"
      onPress={openWhatsApp}
      style={[
        styles.button,
        { bottom: tabRoutes.includes(pathname) ? 90 : 24 },
      ]}
    >
      <Ionicons name="logo-whatsapp" size={32} color="#fff" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    right: 20,
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#25D366',
    elevation: 7,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    zIndex: 100,
  },
});
