import type { BookingStatus } from './booking-status';
import type { Customer } from './customer';
import { PreOrder } from './pre-order';

// A reservation of one table (class Booking in the class diagram)
export class Booking {
  id: string;
  status: BookingStatus = 'requested';
  // for example "SRK-4821"; given when the booking is created
  confirmationNumber = '';
  createdAt: string = new Date().toISOString();
  // at most one pre-order (0..1)
  preOrder: PreOrder | null = null;

  constructor(
    public tableNumber: number,
    // "YYYY-MM-DD"
    public date: string,
    // "HH:MM"
    public time: string,
    public guests: number,
    public customer: Customer,
  ) {
    this.id = `${date}-${time}-${tableNumber}-${Math.random().toString(36).slice(2, 8)}`;
  }

  // creates the pre-order of this booking (or returns the one it has)
  addPreOrder(): PreOrder {
    if (!this.preOrder) this.preOrder = new PreOrder();
    return this.preOrder;
  }

  confirm(): void {
    if (this.status === 'requested') this.status = 'confirmed';
  }

  cancel(): void {
    this.status = 'cancelled';
  }
}
