"use client";

import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import Link from "next/link";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { BRANCHES } from "@/lib/data";
import { trackContact } from "@/lib/meta-pixel";
import { buttonClasses } from "@/components/ui/Button";

export default function BranchesSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Філії"
          title="Три клініки в центрі Києва"
          subtitle="Усі філії працюють щодня, включно зі святами. Запис — на будь-який зручний час."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {BRANCHES.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.07} className="h-full">
              <div className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 transition-colors hover:border-gold/30">
                <h3 className="font-display text-xl font-bold text-pearl">{b.name}</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-muted">
                  <li className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {b.address}
                  </li>
                  <li className="flex items-start gap-2">
                    <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {b.metro}
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {b.hours}
                  </li>
                </ul>
                <div className="mt-auto space-y-3 pt-6">
                  <a
                    href={b.phoneHref}
                    onClick={() => trackContact("phone", b.id)}
                    className="flex items-center gap-2 text-base font-semibold text-pearl transition-colors hover:text-gold"
                  >
                    <Phone className="h-4 w-4 text-gold" /> {b.phoneDisplay}
                  </a>
                  <div className="flex gap-2">
                    <a
                      href={`https://yandex.ru/maps/?rtext=~${encodeURIComponent(b.mapText)}&rtt=auto`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonClasses("outline", "sm", "flex-1")}
                    >
                      Маршрут
                    </a>
                    <a
                      href={b.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackContact("whatsapp", b.id)}
                      aria-label={`WhatsApp клініки ${b.name}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#25D366] transition-colors hover:border-[#25D366]/60"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/contacts" className={buttonClasses("ghost", "md")}>
            Усі контакти та карти →
          </Link>
        </div>
      </div>
    </section>
  );
}
