import { createContext, ReactNode, useContext, useMemo, useState } from 'react';

import { otherGuestsBookings, TABLES } from '@/data/tables';
import { Booking } from '@/models/booking';
import { BookingService } from '@/services/booking-service';
import { kitchen } from '@/services/kitchen';
import { nextDays } from '@/utils/time';

// what the guest has chosen so far on the Book a table screen
export type Draft = {
  date: string;
  time: string;
  guests: number;
  tableNumber: number;
};

type BookingContextValue = {
  myBookings: Booking[];
  setMyBookings: (bookings: Booking[]) => void;
  // the booking in progress (null until a free table is found)
  draft: Draft | null;
  setDraft: (draft: Draft | null) => void;
  service: BookingService;
};

const BookingContext = createContext<BookingContextValue | null>(null);

const OTHER_BOOKINGS = otherGuestsBookings(nextDays(7));

export function BookingProvider({ children }: { children: ReactNode }) {
  const [myBookings, setMyBookings] = useState<Booking[]>([]);
  const [draft, setDraft] = useState<Draft | null>(null);

  const service = useMemo(() => new BookingService(TABLES, [...OTHER_BOOKINGS, ...myBookings], kitchen), [myBookings]);

  return (
    <BookingContext.Provider value={{ myBookings, setMyBookings, draft, setDraft, service }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const value = useContext(BookingContext);
  if (!value) throw new Error('useBooking() must be used inside <BookingProvider>');
  return value;
}
