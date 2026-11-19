"use client";

import { Mail, Phone } from "lucide-react";

import { SITE } from "@/lib/data";
import { trackContact } from "@/lib/meta-pixel";

export default function QuickContacts() {
  return (
    <div className="container-site grid gap-6 text-sm sm:grid-cols-3">
      <div>
        <h3 className="mb-2 font-display font-bold text-pearl">Єдина лінія</h3>
        <a
          href={SITE.phoneHref}
          onClick={() => trackContact("phone")}
          className="flex items-center gap-2 text-muted transition-colors hover:text-gold"
        >
          <Phone className="h-4 w-4 text-gold" /> {SITE.phoneDisplay}
        </a>
      </div>
      <div>
        <h3 className="mb-2 font-display font-bold text-pearl">Пошта</h3>
        <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 text-muted transition-colors hover:text-gold">
          <Mail className="h-4 w-4 text-gold" /> {SITE.email}
        </a>
      </div>
      <div>
        <h3 className="mb-2 font-display font-bold text-pearl">Месенджери</h3>
        <div className="flex gap-4">
          <a
            href={SITE.whatsapp}
            onClick={() => trackContact("whatsapp")}
            className="text-muted transition-colors hover:text-gold"
          >
            WhatsApp
          </a>
          <a
            href={SITE.telegram}
            onClick={() => trackContact("telegram")}
            className="text-muted transition-colors hover:text-gold"
          >
            Telegram
          </a>
        </div>
      </div>
    </div>
  );
}
