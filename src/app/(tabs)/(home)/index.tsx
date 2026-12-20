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
        <View style={styles.hero}>
          <Image
            source={require('@/assets/images/home-plov.jpg')}
            style={styles.photo}
            contentFit="cover"
            accessibilityLabel="Tashkent plov with lamb and carrots"
          />
          <View style={styles.shade} />
          <View style={styles.heroText}>
            <Text style={styles.title}>Silk Road Kitchen</Text>
            <Text style={styles.subtitle}>Uzbek family cuisine in Tashkent</Text>
          </View>
        </View>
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
  hero: { width: '100%', aspectRatio: 1 / 1, maxHeight: 460, backgroundColor: Colors.primary },
  photo: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  // dark blue at the bottom so the white title is easy to read on the photo
  shade: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(18,41,77,0.45)' },
  heroText: { position: 'absolute', left: Spacing.l, right: Spacing.l, bottom: Spacing.l, gap: 2 },
  title: { fontSize: 40, fontFamily: Fonts.display, color: Colors.white },
  subtitle: { fontSize: FontSize.body, color: '#E3E9F3' },
  content: { padding: Spacing.l, gap: Spacing.m, maxWidth: 640, width: '100%', alignSelf: 'center' },
  hours: { fontSize: FontSize.title, fontFamily: Fonts.display, color: Colors.text },
  info: { fontSize: FontSize.body, color: Colors.textSecondary, lineHeight: 26 },
  buttons: { gap: Spacing.m, marginTop: Spacing.s },
  address: { fontSize: FontSize.small, color: Colors.textSecondary, textAlign: 'center', marginTop: Spacing.s },
});
