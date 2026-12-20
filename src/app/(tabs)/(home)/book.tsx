import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ScrollView, ScrollViewInstance, StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { ChoiceButton } from '@/components/choice-button';
import { Stepper } from '@/components/stepper';
import { MAX_GUESTS } from '@/data/tables';
import { Colors, FontSize, Fonts, Radius, Spacing } from '@/constants/theme';
import { useBooking } from '@/state/booking-context';
import { allSlots, availableTimes, formatDay, nextDays, toMinutes } from '@/utils/time';

type Result =
  | { kind: 'free'; tableNumber: number; seats: number }
  | { kind: 'busy'; otherTimes: string[] };

// the 4 free times closest to the time the guest wanted, in time order
function closestTimes(times: string[], wanted: string): string[] {
  const distance = (t: string) => Math.abs(toMinutes(t) - toMinutes(wanted));
  return [...times]
    .sort((a, b) => distance(a) - distance(b))
    .slice(0, 4)
    .sort((a, b) => toMinutes(a) - toMinutes(b));
}

function dayLabel(date: string, index: number): string {
  if (index === 0) return 'Today';
  if (index === 1) return 'Tomorrow';
  return formatDay(date);
}

export default function BookScreen() {
  const { service, setDraft } = useBooking();
  const days = nextDays(7);

  const [date, setDate] = useState(() => days.find((d) => availableTimes(d).length > 0) ?? days[1]);
  const [time, setTime] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const [result, setResult] = useState<Result | null>(null);

  const timesToday = availableTimes(date);

  // scroll down to the answer, otherwise older people don't notice it
  const scrollRef = useRef<ScrollViewInstance>(null);
  useEffect(() => {
    if (result) setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 50);
  }, [result]);

  function check(chosenTime: string) {
    const table = service.findFreeTable(date, chosenTime, guests);
    if (table) {
      setResult({ kind: 'free', tableNumber: table.number, seats: table.seats });
    } else {
      const others = service.suggestTimes(date, guests).filter((t) => t !== chosenTime);
      setResult({ kind: 'busy', otherTimes: closestTimes(others, chosenTime) });
    }
  }

  function goToPreOrder(withPreOrder: boolean) {
    if (result?.kind !== 'free' || !time) return;
    setDraft({ date, time, guests, tableNumber: result.tableNumber });
    router.push(withPreOrder ? '/pre-order' : { pathname: '/pre-order', params: { mode: 'none' } });
  }

  return (
    <ScrollView ref={scrollRef} contentContainerStyle={styles.content}>
      <Text style={styles.label}>1. Date</Text>
      <View style={styles.grid}>
        {days.map((d, i) => (
          <ChoiceButton
            key={d}
            label={dayLabel(d, i)}
            selected={d === date}
            style={styles.dayButton}
            onPress={() => {
              setDate(d);
              if (time && !availableTimes(d).includes(time)) setTime(null);
              setResult(null);
            }}
          />
        ))}
      </View>

      <Text style={styles.label}>2. Time</Text>
      {timesToday.length === 0 ? (
        <Text style={styles.note}>It is too late to book for this day. Please choose another date.</Text>
      ) : (
        <View style={styles.grid}>
          {allSlots()
            .filter((t) => timesToday.includes(t))
            .map((t) => (
              <ChoiceButton
                key={t}
                label={t}
                selected={t === time}
                style={styles.timeButton}
                onPress={() => {
                  setTime(t);
                  setResult(null);
                }}
              />
            ))}
        </View>
      )}

      <View style={styles.guestsRow}>
        <Text style={styles.label}>3. Guests</Text>
        <Stepper
          value={guests}
          min={1}
          max={MAX_GUESTS}
          label="guests"
          onChange={(g) => {
            setGuests(g);
            setResult(null);
          }}
        />
      </View>
      {guests === MAX_GUESTS && <Text style={styles.note}>More than {MAX_GUESTS} guests? Please call the restaurant.</Text>}

      <BigButton
        title="Check availability"
        variant="secondary"
        disabled={!time}
        onPress={() => time && check(time)}
      />

      {result?.kind === 'free' && (
        <View style={[styles.result, styles.free]}>
          <Text style={styles.resultTitle}>✓ Table {result.tableNumber} is free</Text>
          <Text style={styles.resultText}>
            {formatDay(date)} at {time}, {guests} {guests === 1 ? 'guest' : 'guests'} ({result.seats}-seat table)
          </Text>
          <BigButton title="Continue to pre-order" onPress={() => goToPreOrder(true)} />
          <BigButton title="Book without pre-order" variant="secondary" onPress={() => goToPreOrder(false)} />
        </View>
      )}

      {result?.kind === 'busy' && (
        <View style={[styles.result, styles.busy]}>
          <Text style={styles.resultTitle}>✗ No free table at {time}</Text>
          {result.otherTimes.length > 0 ? (
            <>
              <Text style={styles.resultText}>Free times on {formatDay(date)} for {guests} guests:</Text>
              <View style={styles.grid}>
                {result.otherTimes.map((t) => (
                  <ChoiceButton
                    key={t}
                    label={t}
                    style={styles.timeButton}
                    onPress={() => {
                      setTime(t);
                      check(t);
                    }}
                  />
                ))}
              </View>
            </>
          ) : (
            <Text style={styles.resultText}>This day is fully booked. Please choose another date.</Text>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: Spacing.m, gap: Spacing.m, paddingBottom: Spacing.xl, maxWidth: 640, width: '100%', alignSelf: 'center' },
  label: { fontSize: FontSize.title, fontFamily: Fonts.display, color: Colors.primary },
  note: { fontSize: FontSize.small, color: Colors.textSecondary },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.s },
  dayButton: { width: '31.5%' },
  timeButton: { width: '23%' },
  guestsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  result: { borderRadius: Radius.m, padding: Spacing.m, gap: Spacing.m, borderWidth: 2 },
  free: { backgroundColor: Colors.successLight, borderColor: Colors.success },
  busy: { backgroundColor: Colors.dangerLight, borderColor: Colors.danger },
  resultTitle: { fontSize: FontSize.title, fontFamily: Fonts.display, color: Colors.text },
  resultText: { fontSize: FontSize.body, color: Colors.text },
});
