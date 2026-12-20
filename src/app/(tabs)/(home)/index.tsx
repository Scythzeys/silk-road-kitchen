import { Image } from 'expo-image';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BigButton } from '@/components/big-button';
import { OrnamentBand } from '@/components/ornament';
import { Colors, FontSize, Fonts, Spacing } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.top}>
          <Text style={styles.title}>Silk Road Kitchen</Text>
          <Text style={styles.subtitle}>Uzbek family cuisine in Tashkent</Text>
        </View>
        <Image
          source={require('@/assets/images/hero.png')}
          style={styles.photo}
          contentFit="cover"
          accessibilityLabel="A big plate of Tashkent plov"
        />
        <OrnamentBand />

        <View style={styles.content}>
          <Text style={styles.hours}>Open daily 11:00–23:00</Text>
          <Text style={styles.info}>
            Book a table and order your plov in advance — it will be ready when you arrive.
          </Text>

          <View style={styles.buttons}>
            <BigButton title="Book a table" onPress={() => router.push('/book')} />
            <BigButton title="View menu" variant="secondary" onPress={() => router.navigate('/menu')} />
          </View>

          <Text style={styles.address}>📍 Tashkent, Amir Temur street 1</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.primary },
  scroll: { backgroundColor: Colors.background },
  scrollContent: { flexGrow: 1 },
  top: { backgroundColor: Colors.primary, paddingTop: Spacing.l, paddingBottom: Spacing.m, alignItems: 'center', gap: 2 },
  title: { fontSize: 38, fontFamily: Fonts.display, color: Colors.textOnBlue, textAlign: 'center' },
  subtitle: { fontSize: FontSize.body, color: '#C9D4E6' },
  photo: { width: '100%', aspectRatio: 12 / 7, maxHeight: 360 },
  content: { padding: Spacing.l, gap: Spacing.m, maxWidth: 640, width: '100%', alignSelf: 'center' },
  hours: { fontSize: FontSize.title, fontFamily: Fonts.display, color: Colors.text },
  info: { fontSize: FontSize.body, color: Colors.textSecondary, lineHeight: 26 },
  buttons: { gap: Spacing.m, marginTop: Spacing.s },
  address: { fontSize: FontSize.small, color: Colors.textSecondary, textAlign: 'center', marginTop: Spacing.s },
});
