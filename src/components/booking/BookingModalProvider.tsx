"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import Modal from "@/components/ui/Modal";
import BookingForm, { type BookingPrefill } from "@/components/booking/BookingForm";

type BookingContextValue = {
  open: (prefill?: BookingPrefill) => void;
  close: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingModalProvider");
  return ctx;
}

/**
 * Глобальная модалка записи: open({ serviceSlug, branchId }) —
 * автоподстановка услуги, если кнопка «Записаться» была в карточке конкретной услуги.
 */
export default function BookingModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<BookingPrefill>({});
  const [session, setSession] = useState(0);

  const open = useCallback((options?: BookingPrefill) => {
    setPrefill(options ?? {});
    setSession((n) => n + 1); // сброс формы при каждом открытии
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ open, close }), [open, close]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <Modal open={isOpen} onClose={close} label="Форма запису на прийом">
        <BookingForm key={session} prefill={prefill} onDone={close} />
      </Modal>
    </BookingContext.Provider>
  );
}
