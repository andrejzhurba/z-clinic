import Reveal from "@/components/ui/Reveal";

const STATS = [
  { value: "12 000+", label: "усмішок з 2016 року" },
  { value: "до 8", label: "тонів за один візит" },
  { value: "0 ₴", label: "консультація та діагностика" },
  { value: "12 міс", label: "гарантія тону за договором" },
];

export default function TrustBar() {
  return (
    <section className="border-y border-slate-200 bg-white">
      <div className="container-site grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06} className="text-center lg:text-left">
            <p className="font-display text-2xl font-extrabold text-gold sm:text-3xl">{s.value}</p>
            <p className="mt-1 text-sm text-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
