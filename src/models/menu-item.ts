import { formatUZS } from '@/utils/format';

export type Category = 'Main dishes' | 'Soups' | 'Salads' | 'Bakery' | 'Drinks' | 'Desserts';

// A dish on the menu (class MenuItem in docs/uml/class-diagram.png)
export class MenuItem {
  constructor(
    public id: string,
    public name: string,
    public category: Category,
    // price in UZS, a whole number
    public price: number,
    // how long the kitchen needs to cook it, in minutes
    public prepMinutes: number,
    // placeholder "photo": an emoji until we have real photos
    public photo: string,
    public description: string,
  ) {}

  formatPrice(): string {
    return formatUZS(this.price);
  }
}
