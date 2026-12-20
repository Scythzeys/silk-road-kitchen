import { Booking } from '@/models/booking';
import { Customer } from '@/models/customer';
import { MenuItem } from '@/models/menu-item';
import { Table } from '@/models/table';
import { availableTimes, isFarEnoughAhead } from '@/utils/time';

import { Kitchen } from './kitchen';

export type ChosenDish = { menuItem: MenuItem; quantity: number };

// finds free tables and makes bookings (:BookingService in the sequence diagram)
export class BookingService {
  constructor(
    private tables: Table[],
    private bookings: Booking[],
    private kitchen: Kitchen,
  ) {}

  findTable(number: number): Table | undefined {
    return this.tables.find((table) => table.number === number);
  }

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

  // same steps as in the sequence diagram.
  // throws an Error with a message we can show to the user
  createBooking(customer: Customer, table: Table, date: string, time: string, guests: number, dishes: ChosenDish[]): Booking {
    if (!isFarEnoughAhead(date, time)) {
      throw new Error('This time is now less than 2 hours away. Please choose a later time.');
    }
    if (!table.isFree(date, time, this.bookings)) {
      throw new Error(`Sorry, table ${table.number} was just booked at ${time}. Please choose another time.`);
    }

    const booking = customer.makeBooking(table, date, time, guests); // requested
    booking.confirmationNumber = this.newConfirmationNumber();

    const chosen = dishes.filter((dish) => dish.quantity > 0);
    if (chosen.length > 0) {
      const preOrder = booking.addPreOrder();
      for (const dish of chosen) preOrder.addItem(dish.menuItem, dish.quantity);
    }

    if (!this.kitchen.sendPreOrder(booking)) {
      throw new Error('The kitchen could not accept the pre-order. Please try again.');
    }
    booking.confirm(); // confirmed
    return booking;
  }

  // "SRK-" and 4 digits, not used by any other booking
  private newConfirmationNumber(): string {
    let number: string;
    do {
      number = `SRK-${Math.floor(1000 + Math.random() * 9000)}`;
    } while (this.bookings.some((b) => b.confirmationNumber === number));
    return number;
  }
}
