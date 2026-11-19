"use client";

import { BadgeCheck, PhoneCall, Sparkles } from "lucide-react";

import BookingForm from "@/components/booking/BookingForm";
import Reveal from "@/components/ui/Reveal";
import { SITE } from "@/lib/data";
import { trackContact } from "@/lib/meta-pixel";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden py-16 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(180,134,28,0.10),transparent_60%)]"
        aria-hidden
      />
      <div className="container-site relative grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold">Фінальний крок</p>
          <h2 className="font-display text-3xl font-extrabold leading-tight text-pearl sm:text-4xl">
            Усмішка, до якої ви давно йшли, — <span className="text-gradient-gold">за 60 хвилин</span>
          </h2>
          <ul className="mt-6 space-y-3 text-silver">
            <li className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              Безкоштовна консультація з діагностикою тону та точним прогнозом
            </li>
            <li className="flex items-start gap-3">
              <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              Знижка −20% при записі через сайт і гарантія тону 12 місяців
            </li>
            <li className="flex items-start gap-3">
              <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              Передзвонимо за 10 хвилин у робочий час і підберемо зручне вікно
            </li>
          </ul>
          <p className="mt-6 text-sm text-muted">
            Або одразу:{" "}
            <a
              href={SITE.phoneHref}
              onClick={() => trackContact("phone")}
              className="font-semibold text-pearl underline decoration-gold/50 underline-offset-4 hover:text-gold"
            >
              {SITE.phoneDisplay}
            </a>
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <BookingForm variant="inline" />
        </Reveal>
      </div>
    </section>
  );
}
