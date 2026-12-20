import { Booking } from '@/models/booking';
import { Customer } from '@/models/customer';
import { Table } from '@/models/table';
import { weekday } from '@/utils/time';

// fake data until we have a server
export const TABLES: Table[] = [
  new Table(1, 2),
  new Table(2, 2),
  new Table(3, 4),
  new Table(4, 4),
  new Table(5, 4),
  new Table(6, 6),
  new Table(7, 6),
  new Table(8, 8),
];

// the biggest group one table can take
export const MAX_GUESTS = Math.max(...TABLES.map((t) => t.seats));

const OTHER_GUEST = new Customer('Other guest', '');

// other people's bookings on Fri/Sat evenings, so we can test "no free table".
// for 4 guests: 19:00 -> only table 5 is free, 20:00 -> nothing
export function otherGuestsBookings(days: string[]): Booking[] {
  const taken: [number, string][] = [
    [3, '19:00'],
    [4, '19:00'],
    [5, '21:00'],
    [6, '20:00'],
    [7, '20:00'],
    [8, '20:00'],
  ];
  const result: Booking[] = [];
  for (const date of days) {
    const day = weekday(date);
    if (day !== 5 && day !== 6) continue; // only Friday and Saturday
    for (const [tableNumber, time] of taken) {
      const booking = new Booking(tableNumber, date, time, 4, OTHER_GUEST);
      booking.confirm();
      result.push(booking);
    }
  }
  return result;
}
