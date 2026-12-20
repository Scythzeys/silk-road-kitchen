import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { BookingDetails } from '@/components/booking-details';
import { Colors, FontSize, Radius, Spacing } from '@/constants/theme';
import { Booking } from '@/models/booking';

type Props = {
  booking: Booking;
  upcoming: boolean;
  onCancel: () => void;
};

const BADGE = {
  confirmed: { text: 'Confirmed', color: Colors.success, background: Colors.successLight },
  requested: { text: 'Requested', color: Colors.textSecondary, background: Colors.background },
  cancelled: { text: 'Cancelled', color: Colors.danger, background: Colors.dangerLight },
  visited: { text: 'Visited', color: Colors.textSecondary, background: Colors.background },
};

// cancel needs a second tap so nobody cancels by accident
export function BookingCard({ booking, upcoming, onCancel }: Props) {
  const [askingToCancel, setAskingToCancel] = useState(false);
  const canCancel = upcoming && booking.status !== 'cancelled';
  const badge = booking.status === 'confirmed' && !upcoming ? BADGE.visited : BADGE[booking.status];
  const muted = !canCancel;

  return (
    <View style={[styles.card, muted && styles.mutedCard]}>
      <View style={styles.header}>
        <Text style={[styles.number, muted && styles.mutedText]}>{booking.confirmationNumber}</Text>
        <Text style={[styles.badge, { color: badge.color, backgroundColor: badge.background }]}>{badge.text}</Text>
      </View>

      <BookingDetails booking={booking} muted={muted} />

      {canCancel &&
        (askingToCancel ? (
          <View style={styles.ask}>
            <Text style={styles.askText}>Cancel this booking? The table will be given to other guests.</Text>
            <BigButton title="Yes, cancel" onPress={onCancel} style={styles.danger} />
            <BigButton title="Keep booking" variant="secondary" onPress={() => setAskingToCancel(false)} />
          </View>
        ) : (
          <BigButton title="Cancel booking" variant="secondary" onPress={() => setAskingToCancel(true)} />
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.m,
    borderWidth: 2,
    borderColor: Colors.border,
    padding: Spacing.m,
    gap: Spacing.m,
  },
  mutedCard: { backgroundColor: Colors.background, borderStyle: 'dashed' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  number: { fontSize: FontSize.large, fontWeight: '900', color: Colors.text, letterSpacing: 1 },
  mutedText: { color: Colors.textSecondary },
  badge: {
    fontSize: FontSize.small,
    fontWeight: '800',
    paddingHorizontal: Spacing.s,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.s,
    overflow: 'hidden',
  },
  ask: { gap: Spacing.s },
  askText: { fontSize: FontSize.body, color: Colors.text, fontWeight: '600' },
  danger: { backgroundColor: Colors.danger },
});
