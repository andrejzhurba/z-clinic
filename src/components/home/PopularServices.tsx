import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/services/ServiceCard";
import { SERVICES } from "@/lib/data";
import { buttonClasses } from "@/components/ui/Button";

export default function PopularServices() {
  const popular = [
    ...SERVICES.filter((s) => s.popular),
    ...SERVICES.filter((s) => !s.popular),
  ].slice(0, 3);

  return (
    <section className="py-16 lg:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Послуги та ціни"
          title="Прозорі пакети без прихованих доплат"
          subtitle="У вартість уже включені діагностика, захист ясен та ремінералізація. Ціна фіксується при записі зі знижкою 20%."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {popular.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.07} className="h-full">
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/services" className={buttonClasses("outline", "md")}>
            Усі послуги та ціни <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
