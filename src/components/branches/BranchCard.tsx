"use client";

import { Clock, MapPin, MessageCircle, Navigation, Phone, Send } from "lucide-react";

import StylizedMap from "@/components/branches/StylizedMap";
import { buttonClasses } from "@/components/ui/Button";
import type { Branch } from "@/lib/data";
import { trackContact } from "@/lib/meta-pixel";

export function yandexRouteUrl(branch: Branch): string {
  return `https://yandex.ru/maps/?rtext=~${encodeURIComponent(branch.mapText)}&rtt=auto`;
}

export default function BranchCard({ branch, index }: { branch: Branch; index: number }) {
  const routeYandex = `https://yandex.ru/maps/?rtext=~${encodeURIComponent(branch.mapText)}&rtt=auto`;
  const routeGoogle = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.mapText)}`;
  const metroLabel = branch.metro.replace(/^м\.\s*/, "").split(" — ")[0];

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
      <div className="grid lg:grid-cols-2">
        <StylizedMap seed={index + 3} clinicName={branch.name} metroLabel={metroLabel} />
        <div className="p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-pearl">{branch.name}</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {branch.address}
            </li>
            <li className="flex items-start gap-2">
              <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {branch.metro}
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {branch.hours}
            </li>
          </ul>

          <a
            href={branch.phoneHref}
            onClick={() => trackContact("phone", branch.id)}
            className="mt-5 flex items-center gap-2 text-lg font-semibold text-pearl transition-colors hover:text-gold"
          >
            <Phone className="h-5 w-5 text-gold" /> {branch.phoneDisplay}
          </a>

          <div className="mt-5 flex flex-wrap gap-2">
            <a href={routeYandex} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "sm")}>
              Побудувати маршрут
            </a>
            <a href={routeGoogle} target="_blank" rel="noopener noreferrer" className={buttonClasses("outline", "sm")}>
              Google Maps
            </a>
            <a
              href={branch.whatsapp}
              onClick={() => trackContact("whatsapp", branch.id)}
              aria-label={`Написати в WhatsApp — ${branch.name}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#25D366] transition-colors hover:border-[#25D366]/60"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href={branch.telegram}
              onClick={() => trackContact("telegram", branch.id)}
              aria-label={`Написати в Telegram — ${branch.name}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#229ED9] transition-colors hover:border-[#229ED9]/60"
            >
              <Send className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
