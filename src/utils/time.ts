// dates are "YYYY-MM-DD" strings and times are "HH:MM" strings,
// easier to compare and to save than Date objects

export const FIRST_SLOT = '12:00';
export const LAST_SLOT = '21:00';
// A booking holds its table for 2 hours
export const TABLE_HOLD_MINUTES = 120;
// bookings and pre-orders must be made at least 2 hours before the visit (Malika)
export const MIN_HOURS_AHEAD = 2;

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "19:30" -> 1170
export function toMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

// 1170 -> "19:30"
export function fromMinutes(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

// A Date -> "2026-12-25" (local time)
export function dateKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function parseDate(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

// "2026-12-25" -> 5 (Friday)
export function weekday(key: string): number {
  return parseDate(key).getDay();
}

// "2026-12-25" -> "Fri 25 Dec"
export function formatDay(key: string): string {
  const d = parseDate(key);
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

// the next `count` days starting today, as "YYYY-MM-DD"
export function nextDays(count: number, now: Date = new Date()): string[] {
  const days: string[] = [];
  for (let i = 0; i < count; i++) {
    days.push(dateKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)));
  }
  return days;
}

export function allSlots(): string[] {
  const slots: string[] = [];
  for (let m = toMinutes(FIRST_SLOT); m <= toMinutes(LAST_SLOT); m += 60) slots.push(fromMinutes(m));
  return slots;
}

// is this date + time at least 2 hours from now?
export function isFarEnoughAhead(date: string, time: string, now: Date = new Date()): boolean {
  const visit = parseDate(date);
  visit.setMinutes(toMinutes(time));
  return visit.getTime() - now.getTime() >= MIN_HOURS_AHEAD * 60 * 60 * 1000;
}

// times a guest can still choose on this date (today: only 2+ hours from now)
export function availableTimes(date: string, now: Date = new Date()): string[] {
  return allSlots().filter((time) => isFarEnoughAhead(date, time, now));
}
