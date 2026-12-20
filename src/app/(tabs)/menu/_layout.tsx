import { Stack } from 'expo-router';

import { stackScreenOptions } from '@/constants/navigation';

export default function MenuStack() {
  return (
    <Stack screenOptions={stackScreenOptions}>
      <Stack.Screen name="index" options={{ title: 'Menu' }} />
      <Stack.Screen name="[id]" options={{ title: 'Dish details', headerBackTitle: 'Menu' }} />
    </Stack>
  );
}
