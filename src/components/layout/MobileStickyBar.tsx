"use client";

import { MessageCircle, Send } from "lucide-react";
import { useBooking } from "@/components/booking/BookingModalProvider";
import { SITE } from "@/lib/data";
import { trackContact } from "@/lib/meta-pixel";

/** Липкая нижняя панель для мобильных: запись + мессенджеры (80%+ трафика со смартфонов). */
export default function MobileStickyBar() {
  const { open } = useBooking();

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden safe-bottom">
      <div className="grid grid-cols-[1fr_auto_auto] gap-2 p-3">
        <button
          type="button"
          onClick={() => open()}
          className="flex h-12 cursor-pointer items-center justify-center rounded-full bg-gold text-[15px] font-bold text-ink transition-all active:scale-[0.98]"
        >
          Записатися
        </button>
        <a
          href={SITE.whatsapp}
          onClick={() => trackContact("whatsapp")}
          aria-label="Написати в WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366] transition-colors hover:bg-[#25D366]/25"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
        <a
          href={SITE.telegram}
          onClick={() => trackContact("telegram")}
          aria-label="Написати в Telegram"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#229ED9]/15 text-[#229ED9] transition-colors hover:bg-[#229ED9]/25"
        >
          <Send className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}
