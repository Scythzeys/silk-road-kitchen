import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { BookingDetails } from '@/components/booking-details';
import { Colors, FontSize, Fonts, Radius, Spacing } from '@/constants/theme';
import { useBooking } from '@/state/booking-context';

export default function BookingConfirmedScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { myBookings, loaded } = useBooking();
  const booking = myBookings.find((b) => b.id === id);

  if (!loaded) return <Text style={styles.note}>Loading…</Text>;

  if (!booking) {
    return (
      <View style={styles.content}>
        <Text style={styles.title}>Booking not found</Text>
        <BigButton title="Back to Home" onPress={() => router.replace('/')} />
      </View>
    );
  }

  const preOrder = booking.preOrder;
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.check}>
        <Text style={styles.checkMark}>✓</Text>
      </View>
      <Text style={styles.title}>Your table is booked!</Text>
      <Text style={styles.numberLabel}>Booking number</Text>
      <Text style={styles.number}>{booking.confirmationNumber}</Text>

      <View style={styles.card}>
        <BookingDetails booking={booking} />
      </View>

      <Text style={styles.note}>
        {preOrder && preOrder.items.length > 0
          ? `Please arrive on time: your food will be ready at ${booking.time}. Show this number to the waiter.`
          : 'Please arrive on time and show this number to the waiter.'}
      </Text>

      <BigButton title="My bookings" onPress={() => router.replace('/bookings')} />
      <BigButton title="Back to Home" variant="secondary" onPress={() => router.replace('/')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: Spacing.l, gap: Spacing.m, maxWidth: 640, width: '100%', alignSelf: 'center' },
  check: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.successLight,
    borderWidth: 3,
    borderColor: Colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: Spacing.m,
  },
  checkMark: { fontSize: 52, color: Colors.success, fontWeight: '800' },
  title: { fontSize: FontSize.hero, fontFamily: Fonts.display, color: Colors.text, textAlign: 'center' },
  numberLabel: { fontSize: FontSize.body, color: Colors.textSecondary, textAlign: 'center' },
  number: { fontSize: 34, fontWeight: '900', color: Colors.primary, textAlign: 'center', letterSpacing: 2 },
  card: { backgroundColor: Colors.card, borderRadius: Radius.m, borderWidth: 1, borderColor: Colors.border, padding: Spacing.m },
  note: { fontSize: FontSize.body, color: Colors.textSecondary, textAlign: 'center', lineHeight: 26 },
});
