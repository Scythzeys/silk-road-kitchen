import { Image } from 'expo-image';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BigButton } from '@/components/big-button';
import { Colors, FontSize, Radius, Spacing } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Silk Road Kitchen</Text>

        <Image
          source={require('@/assets/images/hero.png')}
          style={styles.photo}
          contentFit="cover"
          accessibilityLabel="A big plate of Tashkent plov"
        />

        <Text style={styles.hours}>Open daily 11:00–23:00</Text>
        <Text style={styles.info}>
          Family restaurant with Uzbek cuisine. Book a table and order your plov in advance —
          it will be ready when you arrive.
        </Text>

        <View style={styles.buttons}>
          <BigButton title="Book a table" onPress={() => router.push('/book')} />
          <BigButton title="View menu" variant="secondary" onPress={() => router.navigate('/menu')} />
        </View>

        <Text style={styles.address}>📍 Tashkent, Amir Temur street 1</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.l, gap: Spacing.m, maxWidth: 640, width: '100%', alignSelf: 'center' },
  title: { fontSize: FontSize.hero, fontWeight: '800', color: Colors.text, textAlign: 'center' },
  photo: { width: '100%', aspectRatio: 12 / 7, borderRadius: Radius.l },
  hours: { fontSize: FontSize.large, fontWeight: '700', color: Colors.text },
  info: { fontSize: FontSize.body, color: Colors.textSecondary, lineHeight: 26 },
  buttons: { gap: Spacing.m, marginTop: Spacing.s },
  address: { fontSize: FontSize.small, color: Colors.textSecondary, textAlign: 'center', marginTop: Spacing.s },
});
