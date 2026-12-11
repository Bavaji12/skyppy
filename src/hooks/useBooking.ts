import { useContext } from 'react';
import { BookingContext, BookingContextValue } from '../context/BookingContext';

export function useBooking(): BookingContextValue {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}
