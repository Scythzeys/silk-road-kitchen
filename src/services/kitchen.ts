import { Booking } from '@/models/booking';

// fake kitchen (:Kitchen in the sequence diagram). no kitchen screen yet,
// so we just keep the orders and print them to the console
export class Kitchen {
  received: { confirmationNumber: string; startAt: string; dishes: string[] }[] = [];

  sendPreOrder(booking: Booking): boolean {
    const preOrder = booking.preOrder;
    if (!preOrder || preOrder.items.length === 0) return true; // nothing to cook in advance
    const order = {
      confirmationNumber: booking.confirmationNumber,
      startAt: `${booking.date} ${preOrder.kitchenStartTime(booking.time)}`,
      dishes: preOrder.items.map((item) => `${item.quantity} × ${item.menuItem.name}`),
    };
    this.received.push(order);
    console.log(`Kitchen received pre-order ${order.confirmationNumber}: start at ${order.startAt}`, order.dishes);
    return true;
  }
}

export const kitchen = new Kitchen();
