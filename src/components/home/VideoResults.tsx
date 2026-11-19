import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import VerticalVideoPlayer from "@/components/media/VerticalVideoPlayer";
import { VIDEO_CASES } from "@/lib/data";

/** Вертикальные Reels-формат видео: на мобильных — свайп-карусель, на десктопе — сетка. */
export default function VideoResults() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Відео-результати"
          title="Результати, які видно в русі"
          subtitle="Живі відео наших пацієнтів — без ретуші та фільтрів. Звук вмикається за кліком."
        />
        <Reveal className="mt-10">
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
            {VIDEO_CASES.map((v) => (
              <div key={v.id} className="w-[72vw] max-w-[320px] shrink-0 snap-center lg:w-auto">
                <VerticalVideoPlayer
                  src={v.src}
                  poster={v.poster}
                  title={v.title}
                  subtitle={v.subtitle}
                  autoPlayInView
                  trackContentName={`video_case_${v.id}`}
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
