import type { Metadata } from "next";

import ComparisonTable from "@/components/services/ComparisonTable";
import FaqAccordion from "@/components/services/FaqAccordion";
import ServiceCard from "@/components/services/ServiceCard";
import ViewContentOnMount from "@/components/analytics/ViewContentOnMount";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import FinalCta from "@/components/home/FinalCta";
import { FAQ, SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Послуги та ціни — відбілювання, гігієна, ремінералізація",
  description:
    "Повний прайс клінік Z: комплексне та експрес-відбілювання, домашні капи, профгігієна Air Flow, ремінералізація емалі. Прозорі ціни, порівняння технологій, відповіді на запитання.",
};

export default function ServicesPage() {
  return (
    <>
      <ViewContentOnMount name="services_page" />
      <PageHero
        eyebrow="Каталог процедур"
        title="Прозорі пакети без прихованих доплат"
        subtitle="У вартість уже включені діагностика, захист ясен та ремінералізація. Ціна фіксується при записі зі знижкою 20%."
      />

      <section className="py-14 lg:py-20">
        <div className="container-site">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.06} className="h-full">
                <ServiceCard service={s} detailed />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-14 lg:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Порівняння"
            title="Яка технологія підходить саме вам"
            subtitle="Порівняли in-office протокол Z з альтернативами, щоб вибір був усвідомленим."
          />
          <Reveal className="mt-10">
            <ComparisonTable />
          </Reveal>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container-site">
          <SectionHeading eyebrow="FAQ" title="Часті запитання" subtitle="Зібрали те, що питають майже на кожній консультації." />
          <Reveal className="mt-10">
            <FaqAccordion items={FAQ} />
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
