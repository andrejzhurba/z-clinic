import type { Metadata } from "next";

import BeforeAfterSlider from "@/components/media/BeforeAfterSlider";
import VerticalVideoPlayer from "@/components/media/VerticalVideoPlayer";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ReviewsSection from "@/components/reviews/ReviewsSection";
import FinalCta from "@/components/home/FinalCta";
import { CASES, VIDEO_CASES, VIDEO_REVIEWS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Результати та відгуки — кейси відбілювання з тонами Vita",
  description:
    "Відео-кейси та фото «до/після» відбілювання в клініках Z: початковий і підсумковий тон за шкалою Vita, тривалість процедури, відео-відгуки пацієнтів.",
};

export default function ResultsPage() {
  return (
    <>
      <PageHero
        eyebrow="Результати"
        title="Кейси, за якими стоять реальні люди"
        subtitle="Фото «до/після» з вимірюваними тонами Vita, відео процесів та відгуки без монтажу."
      />

      <section className="pt-14">
        <div className="container-site">
          <Reveal>
            <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/media/beforeafter-composite.webp"
                alt="Приклад результату відбілювання Z-White: порівняння «до» та «після» на одному фото"
                className="h-72 w-full object-cover object-top sm:h-[26rem]"
              />
              <figcaption className="px-5 py-4 text-sm text-muted">
                Результат протоколу Z-White Pro: 6–8 тонів за один візит. Тон зафіксовано за шкалою Vita.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Фото-кейси"
            title="До / Після: тягніть повзунок"
            subtitle="Тон зафіксовано за шкалою Vita в день процедури. Усі випадки — з письмової згоди пацієнтів."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CASES.map((c, i) => (
              <Reveal key={c.id} delay={(i % 3) * 0.06}>
                <div className="h-full rounded-3xl border border-slate-200 bg-white p-4 sm:p-5">
                  <BeforeAfterSlider before={c.before} after={c.after} alt={c.title} />
                  <div className="px-2 pb-1 pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-pearl">{c.title}</h3>
                      <span className="shrink-0 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
                        {c.fromTone} → {c.toTone}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{c.description}</p>
                    <p className="mt-2 text-xs uppercase tracking-wider text-muted/70">{c.duration}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-14 lg:py-20">
        <div className="container-site">
          <SectionHeading eyebrow="Відео" title="Процеси та живі емоції" />
          <div className="no-scrollbar -mx-4 mt-10 flex snap-x gap-4 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
            {VIDEO_CASES.map((v) => (
              <div key={v.id} className="w-[72vw] max-w-[300px] shrink-0 snap-center lg:w-auto">
                <VerticalVideoPlayer
                  src={v.src}
                  poster={v.poster}
                  title={v.title}
                  subtitle={v.subtitle}
                  trackContentName={`results_video_${v.id}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container-site">
          <SectionHeading eyebrow="Відгуки на відео" title="Що кажуть пацієнти" />
          <div className="no-scrollbar -mx-4 mt-10 flex snap-x gap-4 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
            {VIDEO_REVIEWS.map((v) => (
              <div key={v.id} className="w-[72vw] max-w-[340px] shrink-0 snap-center lg:w-auto">
                <VerticalVideoPlayer
                  src={v.src}
                  poster={v.poster}
                  title={v.title}
                  subtitle={v.subtitle}
                  trackContentName={`video_review_${v.id}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <ReviewsSection />
      <FinalCta />
    </>
  );
}
