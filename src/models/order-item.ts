import { MenuItem } from './menu-item';

// one dish in some quantity (class OrderItem in the class diagram)
export class OrderItem {
  constructor(
    public menuItem: MenuItem,
    public quantity: number,
  ) {}

  // price × quantity, in UZS
  subtotal(): number {
    return this.menuItem.price * this.quantity;
  }
}
