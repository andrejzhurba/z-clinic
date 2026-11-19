import { Droplets, Gauge, ShieldCheck, Snowflake } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

type Cell = {
  icon: LucideIcon;
  title: string;
  text: string;
};

const CELLS: Cell[] = [
  {
    icon: Snowflake,
    title: "Холодне LED-світло Z-Light",
    text: "Лампа не нагріває пульпу зуба. Ви відчуваєте лише легке тепло, а не різкий біль, як при застарілому фотовідбілюванні.",
  },
  {
    icon: Droplets,
    title: "Гель із гідроксиапатитом",
    text: "Склад із нейтральним pH не вимиває мінерали. Гідроксиапатит одночасно освітлює пігмент і заповнює мікротріщини емалі.",
  },
  {
    icon: ShieldCheck,
    title: "Подвійний захист ясен",
    text: "Лікар ізолює м&apos;які тканини рідким кофердамом до нанесення гелю — жодних опіків чи подразнення після процедури.",
  },
  {
    icon: Gauge,
    title: "Точний прогноз по шкалі Vita",
    text: "Перед стартом визначаємо ваш природний підтон емалі. Ви заздалегідь знаєте, на скільки тонів освітляться зуби саме у вашому випадку.",
  },
];

export default function BentoAdvantages() {
  return (
    <section className="border-t border-slate-200 bg-white py-16 lg:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Чому Z"
          title="Чому після Z-White зуби не «стріляють» і не реагують на холодне"
          subtitle="Ми зібрали протокол, у якому комфорт пацієнта важчий за швидкість конвеєра."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {CELLS.map((cell, i) => (
            <Reveal key={cell.title} delay={i * 0.05}>
              <div className="group h-full rounded-3xl border border-slate-200 bg-white p-6 transition-colors duration-300 hover:border-gold/40 sm:p-7">
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
                  <cell.icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-pearl">{cell.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{cell.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
