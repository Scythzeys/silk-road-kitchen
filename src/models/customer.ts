import { Booking } from './booking';
import { Table } from './table';

// A guest who makes bookings (class Customer in the class diagram)
export class Customer {
  constructor(
    public name: string,
    // "+998901234567"
    public phone: string,
  ) {}

  // A new booking of this customer, with status "requested"
  makeBooking(table: Table, date: string, time: string, guests: number): Booking {
    return new Booking(table.number, date, time, guests, this);
  }
}
