import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { Colors } from '@/constants/theme';
import { BookingProvider } from '@/state/booking-context';

export default function RootLayout() {
  return (
    <BookingProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.background },
          headerTintColor: Colors.primary,
          headerTitleStyle: { color: Colors.text, fontSize: 20, fontWeight: '700' },
          contentStyle: { backgroundColor: Colors.background },
        }}>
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
