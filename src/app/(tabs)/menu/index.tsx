import { router } from 'expo-router';
import { useRef } from 'react';
import { Pressable, ScrollView, ScrollViewInstance, StyleSheet, Text, View } from 'react-native';

import { DishPhoto } from '@/components/dish-photo';
import { CATEGORIES, menuByCategory } from '@/data/menu';
import { Colors, FontSize, Fonts, Radius, Spacing } from '@/constants/theme';

const SECTIONS = menuByCategory();

export default function MenuScreen() {
  const listRef = useRef<ScrollViewInstance>(null);
  // y of each category heading (from onLayout), for scrolling to it
  const sectionY = useRef<number[]>([]);

  function scrollToCategory(index: number) {
    listRef.current?.scrollTo({ y: sectionY.current[index] ?? 0, animated: true });
  }

  return (
    <View style={styles.screen}>
      <View style={styles.chipsBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {CATEGORIES.map((category, index) => (
            <Pressable
              key={category}
              accessibilityRole="button"
              onPress={() => scrollToCategory(index)}
              style={({ pressed }) => [styles.chip, pressed && styles.chipPressed]}>
              <Text style={styles.chipText}>{category}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <ScrollView ref={listRef} contentContainerStyle={styles.list}>
        {SECTIONS.map((section, index) => (
          <View key={section.title} onLayout={(e) => (sectionY.current[index] = e.nativeEvent.layout.y)}>
            <Text style={styles.heading}>{section.title}</Text>
            {section.data.map((item) => (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                onPress={() => router.push({ pathname: '/menu/[id]', params: { id: item.id } })}
                style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
                <DishPhoto item={item} size={72} />
                <View style={styles.rowText}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.price}>{item.formatPrice()}</Text>
                </View>
                <Text style={styles.arrow}>›</Text>
              </Pressable>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  chipsBar: { height: 68, borderBottomWidth: 1, borderBottomColor: Colors.border },
  chips: { paddingHorizontal: Spacing.m, gap: Spacing.s, alignItems: 'center' },
  chip: {
    height: 48,
    paddingHorizontal: Spacing.m,
    borderRadius: Radius.l,
    borderWidth: 2,
    borderColor: Colors.primary,
    backgroundColor: Colors.card,
    justifyContent: 'center',
  },
  chipPressed: { backgroundColor: Colors.accentLight },
  chipText: { fontSize: FontSize.small, fontWeight: '700', color: Colors.primary },
  list: { paddingHorizontal: Spacing.m, paddingBottom: Spacing.xl, maxWidth: 640, width: '100%', alignSelf: 'center' },
  heading: { fontSize: FontSize.title, fontFamily: Fonts.display, color: Colors.primary, paddingTop: Spacing.l, paddingBottom: Spacing.s },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.m,
    padding: Spacing.s,
    marginBottom: Spacing.s,
    backgroundColor: Colors.card,
    borderRadius: Radius.m,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  rowPressed: { backgroundColor: Colors.accentLight },
  rowText: { flex: 1, gap: 2 },
  name: { fontSize: FontSize.body, fontWeight: '700', color: Colors.text },
  price: { fontSize: FontSize.body, color: Colors.textSecondary },
  arrow: { fontSize: 32, color: Colors.textSecondary, paddingRight: Spacing.s },
});
