"use client";

import { Check } from "lucide-react";

import Button from "@/components/ui/Button";
import { useBooking } from "@/components/booking/BookingModalProvider";
import { formatPrice, type Service } from "@/lib/data";

export default function ServiceCard({ service, detailed = false }: { service: Service; detailed?: boolean }) {
  const { open } = useBooking();

  return (
    <div
      className={`relative flex h-full flex-col rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:p-7 ${
        service.popular ? "border-gold/50 bg-white" : "border-slate-200 bg-white hover:border-gold/30"
      }`}
    >
      {service.popular && (
        <span className="absolute -top-3 left-6 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink">
          Найчастіше обирають
        </span>
      )}

      <h3 className="font-display text-lg font-bold leading-snug text-pearl">{service.name}</h3>
      <p className="mt-1 text-sm text-muted">{service.tagline}</p>

      <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-display text-2xl font-extrabold text-gold">{formatPrice(service.price)}</span>
        {service.oldPrice && (
          <span className="text-sm text-muted line-through">{formatPrice(service.oldPrice)}</span>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-silver">{service.duration}</span>
        <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-gold">{service.effect}</span>
      </div>

      {detailed && <p className="mt-4 text-sm leading-relaxed text-muted">{service.description}</p>}

      <ul className="mt-4 space-y-2 text-sm text-silver">
        {(detailed ? service.features : service.features.slice(0, 3)).map((f) => (
          <li key={f} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <Button className="w-full" onClick={() => open({ serviceSlug: service.slug })}>
          Записатися на послугу
        </Button>
      </div>
    </div>
  );
}
