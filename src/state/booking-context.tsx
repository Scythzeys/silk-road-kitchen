import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';

import { otherGuestsBookings, TABLES } from '@/data/tables';
import { Booking } from '@/models/booking';
import { Customer } from '@/models/customer';
import { BookingService } from '@/services/booking-service';
import { kitchen } from '@/services/kitchen';
import { copyBooking, loadBookings, loadCustomer, saveBookings, saveCustomer } from '@/services/storage';
import { nextDays } from '@/utils/time';

// what the guest has chosen so far on the Book a table screen
export type Draft = {
  date: string;
  time: string;
  guests: number;
  tableNumber: number;
};

type BookingContextValue = {
  // false until the saved bookings have been read from the phone
  loaded: boolean;
  myBookings: Booking[];
  addBooking: (booking: Booking) => void;
  cancelBooking: (id: string) => void;
  // name and phone from the last booking, to fill in the form
  customer: Customer | null;
  // the booking in progress (null until a free table is found)
  draft: Draft | null;
  setDraft: (draft: Draft | null) => void;
  service: BookingService;
};

const BookingContext = createContext<BookingContextValue | null>(null);

const OTHER_BOOKINGS = otherGuestsBookings(nextDays(7));

export function BookingProvider({ children }: { children: ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const [myBookings, setMyBookings] = useState<Booking[]>([]);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);

  // load saved stuff once when the app starts
  useEffect(() => {
    Promise.all([loadBookings(), loadCustomer()]).then(([bookings, savedCustomer]) => {
      setMyBookings(bookings);
      setCustomer(savedCustomer);
      setLoaded(true);
    });
  }, []);

  // save on every change (not before loading, or we'd save an empty list)
  useEffect(() => {
    if (loaded) saveBookings(myBookings);
  }, [myBookings, loaded]);

  function addBooking(booking: Booking) {
    setMyBookings([...myBookings, booking]);
    setCustomer(booking.customer);
    saveCustomer(booking.customer);
  }

  function cancelBooking(id: string) {
    setMyBookings(
      myBookings.map((b) => {
        if (b.id !== id) return b;
        const copy = copyBooking(b);
        copy.cancel();
        return copy;
      }),
    );
  }

  const service = useMemo(() => new BookingService(TABLES, [...OTHER_BOOKINGS, ...myBookings], kitchen), [myBookings]);

  return (
    <BookingContext.Provider
      value={{ loaded, myBookings, addBooking, cancelBooking, customer, draft, setDraft, service }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const value = useContext(BookingContext);
  if (!value) throw new Error('useBooking() must be used inside <BookingProvider>');
  return value;
}
