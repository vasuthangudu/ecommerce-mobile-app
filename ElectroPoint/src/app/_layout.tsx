import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from '@/store/AppContext';
import { WhatsAppButton } from '@/components/WhatsAppButton';

export default function RootLayout() {
  return (
    <AppProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, animation: 'fade' }} />
      <WhatsAppButton />
    </AppProvider>
  );
}
