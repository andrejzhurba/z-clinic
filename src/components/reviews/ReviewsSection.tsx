"use client";

import { Star } from "lucide-react";
import { useMemo, useState } from "react";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { BRANCHES, REVIEWS, SERVICES, branchById, serviceBySlug } from "@/lib/data";

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors ${
        active
          ? "border-gold bg-gold text-ink"
          : "border-slate-200 bg-slate-100 text-silver hover:border-gold/50 hover:text-pearl"
      }`}
    >
      {children}
    </button>
  );
}

export default function ReviewsSection({
  limit,
  withFilters = true,
}: {
  limit?: number;
  withFilters?: boolean;
}) {
  const [branch, setBranch] = useState<string>("all");
  const [service, setService] = useState<string>("all");

  const filtered = useMemo(
    () =>
      REVIEWS.filter(
        (r) => (branch === "all" || r.branchId === branch) && (service === "all" || r.serviceSlug === service),
      ),
    [branch, service],
  );

  const shown = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section className="border-t border-slate-200 bg-white py-16 lg:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Відгуки"
          title="2 400+ відгуків. Середня оцінка — 4.9"
          subtitle="Фільтруйте за клінікою та послугою — так простіше знайти випадок, схожий на ваш."
        />

        {withFilters && (
          <Reveal className="mt-8 space-y-3">
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              <Chip active={branch === "all"} onClick={() => setBranch("all")}>
                Усі філії
              </Chip>
              {BRANCHES.map((b) => (
                <Chip key={b.id} active={branch === b.id} onClick={() => setBranch(b.id)}>
                  {b.name}
                </Chip>
              ))}
            </div>
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              <Chip active={service === "all"} onClick={() => setService("all")}>
                Усі послуги
              </Chip>
              {SERVICES.map((s) => (
                <Chip key={s.slug} active={service === s.slug} onClick={() => setService(s.slug)}>
                  {s.name.split(" ").slice(0, 2).join(" ")}
                </Chip>
              ))}
            </div>
          </Reveal>
        )}

        {shown.length === 0 ? (
          <p className="mt-10 text-center text-muted">За цими фільтрами відгуків поки немає — спробуйте скинути.</p>
        ) : (
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((r, i) => (
              <Reveal key={r.id} delay={(i % 3) * 0.06}>
                <figure className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center gap-1 text-gold" aria-label={`Оцінка: ${r.rating} з 5`}>
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className={`h-4 w-4 ${s < r.rating ? "fill-gold" : "text-white/20"}`} />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-silver">«{r.text}»</blockquote>
                  <figcaption className="mt-5 flex items-start gap-3 border-t border-slate-200 pt-4 text-xs text-muted">
                    {r.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={r.photo} alt={r.name} className="h-10 w-10 shrink-0 rounded-full object-cover" />
                    ) : (
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/10 text-sm font-bold text-gold">
                        {r.name.charAt(0)}
                      </span>
                    )}
                    <span className="leading-relaxed">
                      <span className="font-semibold text-pearl">{r.name}</span>
                      {" · "}
                      {serviceBySlug(r.serviceSlug)?.name}
                      {" · "}
                      {branchById(r.branchId)?.name}
                      {" · "}
                      {r.date}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
