import { fromMinutes, toMinutes } from '@/utils/time';

import { MenuItem } from './menu-item';
import { OrderItem } from './order-item';

// composition: only create a PreOrder with booking.addPreOrder()
export class PreOrder {
  items: OrderItem[] = [];
  createdAt: string = new Date().toISOString();

  // add a dish; adding the same dish again increases its quantity
  addItem(menuItem: MenuItem, quantity: number): void {
    if (quantity <= 0) return;
    const existing = this.items.find((item) => item.menuItem.id === menuItem.id);
    if (existing) existing.quantity += quantity;
    else this.items.push(new OrderItem(menuItem, quantity));
  }

  // total price in UZS
  total(): number {
    return this.items.reduce((sum, item) => sum + item.subtotal(), 0);
  }

  // number of dishes (2 salads = 2 dishes)
  dishCount(): number {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  // when the kitchen must start: booking time − the longest cooking time
  kitchenStartTime(bookingTime: string): string {
    const longest = Math.max(0, ...this.items.map((item) => item.menuItem.prepMinutes));
    return fromMinutes(toMinutes(bookingTime) - longest);
  }
}
