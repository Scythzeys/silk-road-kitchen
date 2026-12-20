import { Stack } from 'expo-router';

import { stackScreenOptions } from '@/constants/navigation';

export default function HomeStack() {
  return (
    <Stack screenOptions={stackScreenOptions}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="book" options={{ title: 'Book a table', headerBackTitle: 'Home' }} />
    </Stack>
  );
}
