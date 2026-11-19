"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Star } from "lucide-react";
import Link from "next/link";

import Button, { buttonClasses } from "@/components/ui/Button";
import { useBooking } from "@/components/booking/BookingModalProvider";

export default function Hero() {
  const { open } = useBooking();
  const reduce = useReducedMotion();

  const float = (delay: number) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -10, 0] },
          transition: { duration: 5, repeat: Infinity, ease: "easeInOut" as const, delay },
        };

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-gold/10 blur-[120px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[420px] w-[420px] rounded-full bg-ice/10 blur-[120px]"
        aria-hidden
      />

      <div className="container-site relative grid items-center gap-12 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-silver"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Клініка естетичної стоматології · Київ
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-pearl sm:text-5xl lg:text-6xl"
          >
            Ваша усмішка світліша <span className="text-gradient-gold">на 6–8 тонів</span> за 1 візит — без болю та шкоди для емалі
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Бережне LED-відбілювання за американським протоколом Z-White. Проводимо
            цифрову діагностику, захищаємо ясна та фіксуємо результат на 12+ місяців.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Button size="lg" onClick={() => open()} className="w-full sm:w-auto">
              Записатися зі знижкою 20%
            </Button>
            <Link href="/results" className={buttonClasses("outline", "lg", "w-full sm:w-auto")}>
              Дивитися результати <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted"
          >
            <span className="flex items-center gap-1.5">
              <Check className="h-4 w-4 shrink-0 text-gold" /> Без підвищеної чутливості
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="h-4 w-4 shrink-0 text-gold" /> Результат за 60 хвилин
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="h-4 w-4 shrink-0 text-gold" /> Офіційна гарантія
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/result-mirror.webp"
              alt="Пацієтка клініки Z оцінює білу усмішку в дзеркало після відбілювання"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          <motion.div {...float(0)} className="absolute -left-3 top-8 rounded-2xl border border-gold/30 bg-white/90 px-4 py-3 shadow-card backdrop-blur sm:-left-6">
            <p className="font-display text-xl font-extrabold text-gold">−20%</p>
            <p className="text-xs text-muted">на перше відвідування</p>
          </motion.div>

          <motion.div {...float(1.2)} className="absolute -right-2 top-1/3 rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 shadow-card backdrop-blur sm:-right-5">
            <p className="font-display text-xl font-extrabold text-pearl">60 хв</p>
            <p className="text-xs text-muted">до 8 тонів за візит</p>
          </motion.div>

          <motion.div {...float(0.6)} className="absolute -bottom-4 left-6 rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 shadow-card backdrop-blur">
            <div className="flex items-center gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-gold" />
              ))}
            </div>
            <p className="mt-1 text-xs text-muted">гарантія тону за договором</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
