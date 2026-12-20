import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { DISH_PHOTOS } from '@/data/dish-photos';
import { CATEGORY_COLORS } from '@/data/menu';
import { MenuItem } from '@/models/menu-item';

// the photo of a dish, or its emoji on a coloured tile if we don't have a photo
export function DishPhoto({ item, size }: { item: MenuItem; size: number }) {
  const photo = DISH_PHOTOS[item.id];
  const box = { width: size, height: size, borderRadius: size * 0.18 };

  if (photo) {
    return (
      <Image source={photo.image} style={box} contentFit="cover" accessibilityLabel={`Photo of ${item.name}`} />
    );
  }

  return (
    <View
      accessibilityLabel={`Photo of ${item.name}`}
      style={[styles.tile, box, { backgroundColor: CATEGORY_COLORS[item.category] }]}>
      <Text style={{ fontSize: size * 0.55 }}>{item.photo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { alignItems: 'center', justifyContent: 'center' },
});
