import { Philosopher_700Bold, useFonts } from '@expo-google-fonts/philosopher';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { stackScreenOptions } from '@/constants/navigation';
import { BookingProvider } from '@/state/booking-context';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Philosopher_700Bold });
  if (!fontsLoaded) return null; // show nothing until the title font is there

  return (
    <BookingProvider>
      <StatusBar style="light" />
      <Stack screenOptions={stackScreenOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="pre-order" options={{ title: 'Pre-order', headerBackTitle: 'Back' }} />
        <Stack.Screen
          name="booking-confirmed"
          options={{ title: 'Booking confirmed', headerBackVisible: false, gestureEnabled: false }}
        />
      </Stack>
    </BookingProvider>
  );
}
