import { Tabs } from 'expo-router/js-tabs';
import { Text, View } from 'react-native';

import { OrnamentBand } from '@/components/ornament';

import { Colors } from '@/constants/theme';

// emoji as tab icons, so we don't need an icon library
function TabIcon({ emoji, focused }: { emoji: string; focused: boolean }) {
  return <Text style={{ fontSize: 26, opacity: focused ? 1 : 0.6 }}>{emoji}</Text>;
}

// blue tab bar with the ornament on top
function TabBarBackground() {
  return (
    <View style={{ flex: 1, backgroundColor: Colors.primary }}>
      <OrnamentBand />
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.accent,
        tabBarInactiveTintColor: '#B8C6DD',
        tabBarBackground: () => <TabBarBackground />,
        tabBarStyle: { height: 92, paddingTop: 22, paddingBottom: 10, borderTopWidth: 0 },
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
