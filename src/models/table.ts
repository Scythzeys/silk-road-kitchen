import { TABLE_HOLD_MINUTES, toMinutes } from '@/utils/time';

import type { Booking } from './booking';

// A table in the restaurant (class Table in the class diagram)
export class Table {
  constructor(
    public number: number,
    public seats: number,
  ) {}

  // a booking keeps the table for 2 hours
  isFree(date: string, time: string, bookings: Booking[]): boolean {
    return !bookings.some(
      (b) =>
        b.tableNumber === this.number &&
        b.status !== 'cancelled' &&
        b.date === date &&
        Math.abs(toMinutes(b.time) - toMinutes(time)) < TABLE_HOLD_MINUTES,
    );
  }
}
