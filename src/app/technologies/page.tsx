import type { Metadata } from "next";
import { FlaskConical, Lamp, Microscope, ShieldCheck } from "lucide-react";

import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import FinalCta from "@/components/home/FinalCta";
import { CERTIFICATES, TECH_STAGES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Технології — обладнання, гелі та безпека протоколів",
  description:
    "Як влаштоване відбілювання в клініках Z: LED-лампа холодного світла Z-Light, гелі з гідроксиапатитом Z-Gel, сертифікати ISO 13485 та держреєстрація МОЗ України, 6 етапів протоколу.",
};

const EQUIPMENT = [
  {
    icon: Lamp,
    title: "Лампа Z-Light LED",
    text: "Холодне світло 480 нм прискорює реакцію відбілювання вдвічі — без нагрівання емалі та без зростання чутливості. Кожна насадка одноразова.",
  },
  {
    icon: FlaskConical,
    title: "Гелі Z-Gel",
    text: "Професійні склади на пероксиді карбаміду з нейтральним pH та гідроксиапатитом: поки гель працює по пігменту, мінерали ущільнюють емаль.",
  },
  {
    icon: Microscope,
    title: "Цифрова діагностика",
    text: "Інтраоральний сканер та еталонна шкала Vita фіксують тон до і після. Ви бачите вимірюваний результат, а не «стало біліше».",
  },
];

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Технології"
        title="Медичний протокол замість «косметичних кабінетів у ТРЦ»"
        subtitle="Відбілювання — це медична процедура. Працюємо виключно сертифікованими препаратами з реєстрацією МОЗ України та стерилізацією інструментів класу B."
      />

      <section className="py-14 lg:py-20">
        <div className="container-site">
          <SectionHeading eyebrow="Оснащення" title="Обладнання та матеріали" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {EQUIPMENT.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.07} className="h-full">
                <div className="h-full rounded-3xl border border-slate-200 bg-white p-7 transition-colors hover:border-gold/40">
                  <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 text-gold">
                    <e.icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-pearl">{e.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{e.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-14 lg:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Етапи"
            title="6 кроків протоколу Z-White"
            subtitle="Кожен візит іде за одним стандартом — у будь-якій з трьох клінік мережі."
          />
          <Reveal className="mt-10">
            <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/media/procedure-led.webp"
                alt="Пацієнтка під час LED-активації лампою Z-Light у клініці Z"
                className="h-64 w-full object-cover sm:h-80"
              />
              <figcaption className="px-5 py-4 text-sm text-muted">
                Холодна LED-активація Z-Light (480 нм): пацієнтка відпочиває, поки гель працює по пігменту.
              </figcaption>
            </figure>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TECH_STAGES.map((s, i) => (
              <Reveal key={s.step} delay={(i % 3) * 0.06}>
                <div className="flex h-full gap-4 rounded-3xl border border-slate-200 bg-white p-6">
                  <span className="font-display text-3xl font-extrabold text-gold/40">{s.step}</span>
                  <div>
                    <h3 className="font-display font-bold text-pearl">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Безпека"
            title="Сертифікати та стерильність"
            subtitle="Медична ліцензія, міжнародні стандарти та стерилізація класу B — нудно, але саме це означає «безпечно»."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATES.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06}>
                <div className="h-full rounded-3xl border border-slate-200 bg-white p-6 text-center">
                  <ShieldCheck className="mx-auto mb-4 h-8 w-8 text-gold" />
                  <h3 className="font-display font-bold text-pearl">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
