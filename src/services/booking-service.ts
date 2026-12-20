import { Booking } from '@/models/booking';
import { Table } from '@/models/table';
import { availableTimes } from '@/utils/time';

// finds free tables and makes bookings (:BookingService in the sequence diagram)
export class BookingService {
  constructor(
    private tables: Table[],
    private bookings: Booking[],
  ) {}

  // the smallest free table with enough seats, or null if there is none
  findFreeTable(date: string, time: string, guests: number): Table | null {
    const bigEnough = this.tables
      .filter((table) => table.seats >= guests)
      .sort((a, b) => a.seats - b.seats || a.number - b.number);
    for (const table of bigEnough) {
      if (table.isFree(date, time, this.bookings)) return table;
    }
    return null;
  }

  // other times on the same date when a table for this group is free
  suggestTimes(date: string, guests: number, now: Date = new Date()): string[] {
    return availableTimes(date, now).filter((time) => this.findFreeTable(date, time, guests) !== null);
  }
}
