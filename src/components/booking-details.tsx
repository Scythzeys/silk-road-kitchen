import { StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Spacing } from '@/constants/theme';
import { Booking } from '@/models/booking';
import { formatUZS } from '@/utils/format';
import { formatDay } from '@/utils/time';

export function BookingDetails({ booking, muted = false }: { booking: Booking; muted?: boolean }) {
  const color = muted ? Colors.textSecondary : Colors.text;
  const preOrder = booking.preOrder;
  return (
    <View style={styles.box}>
      <Text style={[styles.line, styles.strong, { color }]}>
        📅 {formatDay(booking.date)} at {booking.time}
      </Text>
      <Text style={[styles.line, { color }]}>
        👥 {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'} · Table {booking.tableNumber}
      </Text>
      {preOrder && preOrder.items.length > 0 ? (
        <>
          {preOrder.items.map((item) => (
            <Text key={item.menuItem.id} style={[styles.line, { color }]}>
              🍽️ {item.quantity} × {item.menuItem.name} — {formatUZS(item.subtotal())}
            </Text>
          ))}
          <Text style={[styles.line, styles.strong, { color }]}>Total {formatUZS(preOrder.total())}</Text>
        </>
      ) : (
        <Text style={[styles.line, { color }]}>🍽️ No pre-order</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: Spacing.xs },
  line: { fontSize: FontSize.body, lineHeight: 26 },
  strong: { fontWeight: '800' },
});
