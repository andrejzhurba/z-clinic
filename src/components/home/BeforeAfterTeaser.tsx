import { ArrowRight } from "lucide-react";
import Link from "next/link";

import BeforeAfterSlider from "@/components/media/BeforeAfterSlider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { CASES } from "@/lib/data";
import { buttonClasses } from "@/components/ui/Button";

export default function BeforeAfterTeaser() {
  const items = CASES.slice(0, 2);

  return (
    <section className="py-16 lg:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="До / Після"
          title="Потягніть повзунок — і все стане видно"
          subtitle="Кожен випадок зафіксовано за шкалою Vita: тон до процедури та результат після."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08}>
              <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-5">
                <BeforeAfterSlider before={c.before} after={c.after} alt={c.title} />
                <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-1 pt-4">
                  <div>
                    <h3 className="font-display font-bold text-pearl">{c.title}</h3>
                    <p className="mt-1 text-sm text-muted">
                      Тон <b className="text-silver">{c.fromTone}</b> → <b className="text-gold">{c.toTone}</b> · {c.duration}
                    </p>
                  </div>
                  <Link href="/results" className={buttonClasses("ghost", "sm")}>
                    Кейс повністю <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
