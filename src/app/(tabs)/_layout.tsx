import { Tabs } from 'expo-router/js-tabs';
import { Text } from 'react-native';

import { Colors } from '@/constants/theme';

// emoji as tab icons, so we don't need an icon library
function TabIcon({ emoji, focused }: { emoji: string; focused: boolean }) {
  return <Text style={{ fontSize: 26, opacity: focused ? 1 : 0.55 }}>{emoji}</Text>;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textSecondary,
        tabBarStyle: { height: 76, paddingTop: 6, paddingBottom: 10, backgroundColor: Colors.card },
        tabBarLabelStyle: { fontSize: 15, fontWeight: '700' },
        sceneStyle: { backgroundColor: Colors.background },
      }}>
      <Tabs.Screen
        name="(home)"
        options={{ title: 'Home', tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" focused={focused} /> }}
      />
      <Tabs.Screen
        name="menu"
        options={{ title: 'Menu', tabBarIcon: ({ focused }) => <TabIcon emoji="🍽️" focused={focused} /> }}
      />
      <Tabs.Screen
        name="bookings"
        options={{ title: 'My bookings', tabBarIcon: ({ focused }) => <TabIcon emoji="📋" focused={focused} /> }}
      />
    </Tabs>
  );
}
