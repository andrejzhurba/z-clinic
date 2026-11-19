"use client";

import { motion } from "framer-motion";
import { Check, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";

import { buttonClasses } from "@/components/ui/Button";
import { SITE } from "@/lib/data";
import { trackContact } from "@/lib/meta-pixel";

export default function ThankYouContent() {
  return (
    <section className="relative flex min-h-[70dvh] items-center overflow-hidden py-16">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(180,134,28,0.12),transparent_65%)]"
        aria-hidden
      />
      <div className="container-site relative text-center">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 16 }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold text-ink shadow-glow-gold"
        >
          <Check className="h-10 w-10" strokeWidth={3} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mt-8 font-display text-3xl font-extrabold text-pearl sm:text-4xl"
        >
          Дякуємо! Заявку прийнято
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted"
        >
          Адміністратор передзвонить протягом 10 хвилин у робочий час, підтвердить запис і
          підкаже, як підготуватися до процедури. А поки — зазирніть у наші соцмережі, там
          свіжі усмішки щодня.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href={SITE.whatsapp}
            onClick={() => trackContact("whatsapp")}
            className={buttonClasses("primary", "lg", "w-full sm:w-auto")}
          >
            <MessageCircle className="h-5 w-5" /> Написати в WhatsApp
          </a>
          <a
            href={SITE.phoneHref}
            onClick={() => trackContact("phone")}
            className={buttonClasses("outline", "lg", "w-full sm:w-auto")}
          >
            <Phone className="h-4 w-4" /> {SITE.phoneDisplay}
          </a>
          <Link href="/" className={buttonClasses("ghost", "lg", "w-full sm:w-auto")}>
            На головну
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
