import { router, Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { DishPhoto } from '@/components/dish-photo';
import { DISH_PHOTOS } from '@/data/dish-photos';
import { findMenuItem } from '@/data/menu';
import { Colors, FontSize, Fonts, Spacing } from '@/constants/theme';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = findMenuItem(id);

  if (!item) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.name}>Dish not found</Text>
        <BigButton title="Back to menu" onPress={() => router.navigate('/menu')} />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: item.name }} />
      <View style={styles.photo}>
        <DishPhoto item={item} size={260} />
        {DISH_PHOTOS[item.id] && <Text style={styles.credit}>Photo: {DISH_PHOTOS[item.id].credit}</Text>}
      </View>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>{item.formatPrice()}</Text>
      <Text style={styles.time}>⏱ Cooking time: {item.prepMinutes} min</Text>
      <Text style={styles.description}>{item.description}</Text>
      <BigButton title="Book a table" onPress={() => router.push('/book')} style={styles.button} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: Spacing.l, gap: Spacing.s, maxWidth: 640, width: '100%', alignSelf: 'center' },
  photo: { alignItems: 'center', marginBottom: Spacing.m, gap: Spacing.xs },
  credit: { fontSize: 13, color: Colors.textSecondary },
  name: { fontSize: FontSize.hero, fontFamily: Fonts.display, color: Colors.text },
  price: { fontSize: FontSize.large, fontWeight: '700', color: Colors.primary },
  time: { fontSize: FontSize.body, color: Colors.textSecondary },
  description: { fontSize: FontSize.body, color: Colors.text, lineHeight: 27, marginTop: Spacing.s },
  button: { marginTop: Spacing.l },
  notFound: { flex: 1, padding: Spacing.l, gap: Spacing.l, justifyContent: 'center' },
});
