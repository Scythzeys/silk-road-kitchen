import { Image, StyleSheet, View } from 'react-native';

import { Colors } from '@/constants/theme';

// stripe with 8-pointed stars, like on the tiles. the picture is repeated across
export function OrnamentBand() {
  return (
    <Image
      source={require('@/assets/images/ornament.png')}
      resizeMode="repeat"
      style={styles.band}
      accessible={false}
    />
  );
}

// blue header with the ornament at the bottom
export function HeaderBackground() {
  return (
    <View style={styles.header}>
      <View style={styles.headerBlue} />
      <OrnamentBand />
    </View>
  );
}

const styles = StyleSheet.create({
  band: { width: '100%', height: 18 },
  header: { flex: 1, backgroundColor: Colors.primary },
  headerBlue: { flex: 1 },
});
