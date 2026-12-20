import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BigButton } from '@/components/big-button';
import { BookingCard } from '@/components/booking-card';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import { Booking } from '@/models/booking';
import { useBooking } from '@/state/booking-context';
import { isFarEnoughAhead } from '@/utils/time';

function isUpcoming(b: Booking, now: Date): boolean {
  const [y, m, d] = b.date.split('-').map(Number);
  const [hh, mm] = b.time.split(':').map(Number);
  return new Date(y, m - 1, d, hh, mm).getTime() > now.getTime();
}

const byDateTime = (a: Booking, b: Booking) => (a.date + a.time).localeCompare(b.date + b.time);

export default function BookingsScreen() {
  const { loaded, myBookings, cancelBooking } = useBooking();
  const now = new Date();

  const upcoming = myBookings.filter((b) => b.status !== 'cancelled' && isUpcoming(b, now)).sort(byDateTime);
  const others = myBookings.filter((b) => !upcoming.includes(b)).sort(byDateTime).reverse();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>My bookings</Text>

        {!loaded && <Text style={styles.text}>Loading…</Text>}

        {loaded && myBookings.length === 0 && (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📋</Text>
            <Text style={styles.text}>You have no bookings yet.</Text>
            <BigButton title="Book a table" onPress={() => router.push('/book')} />
          </View>
        )}

        {upcoming.length > 0 && <Text style={styles.heading}>Upcoming</Text>}
        {upcoming.map((b) => (
          <BookingCard key={b.id} booking={b} upcoming onCancel={() => cancelBooking(b.id)} />
        ))}

        {others.length > 0 && <Text style={styles.heading}>Past and cancelled</Text>}
        {others.map((b) => (
          <BookingCard key={b.id} booking={b} upcoming={false} onCancel={() => {}} />
        ))}

        {upcoming.length > 0 && upcoming.some((b) => !isFarEnoughAhead(b.date, b.time, now)) && (
          <Text style={styles.note}>The kitchen is already cooking for bookings within 2 hours.</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.m, gap: Spacing.m, paddingBottom: Spacing.xl, maxWidth: 640, width: '100%', alignSelf: 'center' },
  title: { fontSize: FontSize.hero, fontWeight: '800', color: Colors.text, textAlign: 'center' },
  heading: { fontSize: FontSize.large, fontWeight: '800', color: Colors.text, marginTop: Spacing.s },
  text: { fontSize: FontSize.body, color: Colors.textSecondary, textAlign: 'center' },
  empty: { gap: Spacing.m, marginTop: Spacing.xl },
  emptyIcon: { fontSize: 56, textAlign: 'center' },
  note: { fontSize: FontSize.small, color: Colors.textSecondary, textAlign: 'center' },
});
