import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { DishPhoto } from '@/components/dish-photo';
import { Stepper } from '@/components/stepper';
import { TextField } from '@/components/text-field';
import { MENU, menuByCategory } from '@/data/menu';
import { Colors, FontSize, Fonts, Radius, Spacing } from '@/constants/theme';
import { Customer } from '@/models/customer';
import { PreOrder } from '@/models/pre-order';
import { useBooking } from '@/state/booking-context';
import { formatUZS } from '@/utils/format';
import { cleanPhone, isValidPhone } from '@/utils/phone';
import { formatDay } from '@/utils/time';

const SECTIONS = menuByCategory();
const MAX_PER_DISH = 10;

export default function PreOrderScreen() {
  const { mode } = useLocalSearchParams<{ mode?: string }>();
  const withDishes = mode !== 'none';
  const { draft, setDraft, service, addBooking, customer } = useBooking();

  // quantity of every dish, by menu item id
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  // filled in from the last booking
  const [name, setName] = useState(customer?.name ?? '');
  const [phone, setPhone] = useState(cleanPhone(customer?.phone ?? ''));
  const [triedToConfirm, setTriedToConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const saving = useRef(false); // so a double tap doesn't make 2 bookings

  if (!draft) {
    return (
      <View style={styles.empty}>
        <Text style={styles.title}>Choose a table first</Text>
        <BigButton title="Book a table" onPress={() => router.replace('/book')} />
      </View>
    );
  }

  const chosen = MENU.filter((item) => (quantities[item.id] ?? 0) > 0).map((item) => ({
    menuItem: item,
    quantity: quantities[item.id],
  }));
  // only used to show the total and kitchen time
  const preview = new PreOrder();
  chosen.forEach((dish) => preview.addItem(dish.menuItem, dish.quantity));

  const nameOk = name.trim().length >= 2;
  const phoneOk = isValidPhone(phone);

  function confirm() {
    setTriedToConfirm(true);
    if (!draft || !nameOk || !phoneOk || saving.current) return;
    const table = service.findTable(draft.tableNumber);
    if (!table) return;
    saving.current = true;
    try {
      const customer = new Customer(name.trim(), '+998' + phone);
      const booking = service.createBooking(customer, table, draft.date, draft.time, draft.guests, withDishes ? chosen : []);
      addBooking(booking);
      setDraft(null);
      router.dismissAll();
      router.replace({ pathname: '/booking-confirmed', params: { id: booking.id } });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
      saving.current = false;
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Stack.Screen options={{ title: withDishes ? 'Pre-order' : 'Your details' }} />

      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          {formatDay(draft.date)} · {draft.time} · {draft.guests} {draft.guests === 1 ? 'guest' : 'guests'} · Table{' '}
          {draft.tableNumber}
        </Text>
      </View>

      {withDishes && (
        <>
          <Text style={styles.hint}>Choose dishes and they will be ready when you arrive.</Text>
          {SECTIONS.map((section) => (
            <View key={section.title} style={styles.section}>
              <Text style={styles.heading}>{section.title}</Text>
              {section.data.map((item) => (
                <View key={item.id} style={styles.row}>
                  <DishPhoto item={item} size={52} />
                  <View style={styles.rowText}>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.price}>{item.formatPrice()}</Text>
                  </View>
                  <Stepper
                    size="medium"
                    label={item.name}
                    value={quantities[item.id] ?? 0}
                    min={0}
                    max={MAX_PER_DISH}
                    onChange={(q) => setQuantities({ ...quantities, [item.id]: q })}
                  />
                </View>
              ))}
            </View>
          ))}

          <View style={styles.totalBox}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{formatUZS(preview.total())}</Text>
            </View>
            {chosen.length > 0 ? (
              <Text style={styles.kitchen}>👩‍🍳 Kitchen starts cooking at {preview.kitchenStartTime(draft.time)}</Text>
            ) : (
              <Text style={styles.kitchen}>No dishes yet — you can also order at the restaurant.</Text>
            )}
          </View>
        </>
      )}

      <TextField
        label="Your name"
        placeholder="For example, Dilnoza"
        value={name}
        onChangeText={setName}
        autoComplete="name"
        textContentType="name"
        error={triedToConfirm && !nameOk ? 'Please enter your name.' : undefined}
      />
      <TextField
        label="Phone"
        prefix="+998"
        placeholder="90 123 45 67"
        value={phone}
        onChangeText={(text) => setPhone(cleanPhone(text))}
        keyboardType="phone-pad"
        autoComplete="tel"
        textContentType="telephoneNumber"
        error={triedToConfirm && !phoneOk ? 'Please enter 9 digits after +998.' : undefined}
      />

      {error && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
          <BigButton title="Choose another time" variant="secondary" onPress={() => router.back()} />
        </View>
      )}

      <BigButton title="Confirm booking" disabled={!nameOk || !phoneOk} onPress={confirm} />
      <Text style={styles.note}>
        {withDishes ? 'Pre-orders close 2 hours before your visit. ' : ''}You pay in the restaurant.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: Spacing.m, gap: Spacing.m, paddingBottom: Spacing.xl, maxWidth: 640, width: '100%', alignSelf: 'center' },
  empty: { flex: 1, padding: Spacing.l, gap: Spacing.l, justifyContent: 'center' },
  title: { fontSize: FontSize.title, fontFamily: Fonts.display, color: Colors.text },
  summary: { backgroundColor: Colors.accentLight, borderRadius: Radius.m, padding: Spacing.m },
  summaryText: { fontSize: FontSize.body, fontWeight: '700', color: Colors.text },
  hint: { fontSize: FontSize.body, color: Colors.textSecondary },
  section: { gap: Spacing.s },
  heading: { fontSize: FontSize.title, fontFamily: Fonts.display, color: Colors.primary, marginTop: Spacing.s },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.s,
    padding: Spacing.s,
    backgroundColor: Colors.card,
    borderRadius: Radius.m,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  rowText: { flex: 1 },
  name: { fontSize: FontSize.body, fontWeight: '700', color: Colors.text },
  price: { fontSize: FontSize.small, color: Colors.textSecondary },
  totalBox: { borderTopWidth: 3, borderTopColor: Colors.accent, paddingTop: Spacing.m, gap: Spacing.xs },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  totalLabel: { fontSize: FontSize.title, fontFamily: Fonts.display, color: Colors.text },
  totalValue: { fontSize: FontSize.title, fontWeight: '800', color: Colors.primary },
  kitchen: { fontSize: FontSize.body, color: Colors.textSecondary },
  errorBox: { backgroundColor: Colors.dangerLight, borderColor: Colors.danger, borderWidth: 2, borderRadius: Radius.m, padding: Spacing.m, gap: Spacing.m },
  errorText: { fontSize: FontSize.body, color: Colors.text, fontWeight: '700' },
  note: { fontSize: FontSize.small, color: Colors.textSecondary, textAlign: 'center' },
});
