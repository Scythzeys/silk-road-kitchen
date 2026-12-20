import AsyncStorage from '@react-native-async-storage/async-storage';

import { findMenuItem } from '@/data/menu';
import { Booking } from '@/models/booking';
import { BookingStatus } from '@/models/booking-status';
import { Customer } from '@/models/customer';

// bookings are saved as JSON and turned back into classes when loading

const BOOKINGS_KEY = 'srk.bookings.v1';
const CUSTOMER_KEY = 'srk.customer.v1';

type CustomerData = { name: string; phone: string };
type BookingData = {
  id: string;
  tableNumber: number;
  date: string;
  time: string;
  guests: number;
  status: BookingStatus;
  confirmationNumber: string;
  createdAt: string;
  customer: CustomerData;
  preOrder: { createdAt: string; items: { menuItemId: string; quantity: number }[] } | null;
};

export function bookingToData(b: Booking): BookingData {
  return {
    id: b.id,
    tableNumber: b.tableNumber,
    date: b.date,
    time: b.time,
    guests: b.guests,
    status: b.status,
    confirmationNumber: b.confirmationNumber,
    createdAt: b.createdAt,
    customer: { name: b.customer.name, phone: b.customer.phone },
    preOrder: b.preOrder
      ? {
          createdAt: b.preOrder.createdAt,
          items: b.preOrder.items.map((item) => ({ menuItemId: item.menuItem.id, quantity: item.quantity })),
        }
      : null,
  };
}

export function bookingFromData(d: BookingData): Booking {
  const booking = new Booking(d.tableNumber, d.date, d.time, d.guests, new Customer(d.customer.name, d.customer.phone));
  booking.id = d.id;
  booking.status = d.status;
  booking.confirmationNumber = d.confirmationNumber;
  booking.createdAt = d.createdAt;
  if (d.preOrder) {
    const preOrder = booking.addPreOrder();
    preOrder.createdAt = d.preOrder.createdAt;
    for (const item of d.preOrder.items) {
      const menuItem = findMenuItem(item.menuItemId);
      if (menuItem) preOrder.addItem(menuItem, item.quantity); // skip dishes removed from the menu
    }
  }
  return booking;
}

// copy of a booking, so we don't change React state in place
export function copyBooking(b: Booking): Booking {
  return bookingFromData(bookingToData(b));
}

export async function loadBookings(): Promise<Booking[]> {
  try {
    const json = await AsyncStorage.getItem(BOOKINGS_KEY);
    if (!json) return [];
    return (JSON.parse(json) as BookingData[]).map(bookingFromData);
  } catch (e) {
    console.warn('Could not read saved bookings, starting with an empty list', e);
    return [];
  }
}

export async function saveBookings(bookings: Booking[]): Promise<void> {
  try {
    await AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings.map(bookingToData)));
  } catch (e) {
    console.warn('Could not save bookings', e);
  }
}

export async function loadCustomer(): Promise<Customer | null> {
  try {
    const json = await AsyncStorage.getItem(CUSTOMER_KEY);
    if (!json) return null;
    const d = JSON.parse(json) as CustomerData;
    return new Customer(d.name, d.phone);
  } catch {
    return null;
  }
}

export async function saveCustomer(customer: Customer): Promise<void> {
  try {
    await AsyncStorage.setItem(CUSTOMER_KEY, JSON.stringify({ name: customer.name, phone: customer.phone }));
  } catch (e) {
    console.warn('Could not save the customer', e);
  }
}
