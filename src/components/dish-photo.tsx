import { StyleSheet, Text, View } from 'react-native';

import { CATEGORY_COLORS } from '@/data/menu';
import { MenuItem } from '@/models/menu-item';

// the "photo" of a dish: its emoji on a tile in the colour of its category
export function DishPhoto({ item, size }: { item: MenuItem; size: number }) {
  return (
    <View
      accessibilityLabel={`Photo of ${item.name}`}
      style={[
        styles.tile,
        { width: size, height: size, borderRadius: size * 0.18, backgroundColor: CATEGORY_COLORS[item.category] },
      ]}>
      <Text style={{ fontSize: size * 0.55 }}>{item.photo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { alignItems: 'center', justifyContent: 'center' },
});
