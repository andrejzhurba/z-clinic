"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import Button from "@/components/ui/Button";
import { useBooking } from "@/components/booking/BookingModalProvider";
import { SITE } from "@/lib/data";
import { trackContact } from "@/lib/meta-pixel";

const NAV = [
  { href: "/services", label: "Послуги та ціни" },
  { href: "/technologies", label: "Технології" },
  { href: "/results", label: "Результати" },
  { href: "/contacts", label: "Клініки" },
];

export default function Header() {
  const { open } = useBooking();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || menuOpen
          ? "border-slate-200 bg-white/80 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="container-site flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <Link
          href="/"
          className="flex items-baseline gap-0.5 font-display text-3xl font-extrabold tracking-tight text-pearl"
          aria-label="Z — на головну"
        >
          Z<span className="text-gold">.</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Основна навігація">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-pearl"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={SITE.phoneHref}
            onClick={() => trackContact("phone")}
            className="flex items-center gap-2 text-sm font-semibold text-pearl transition-colors hover:text-gold"
          >
            <Phone className="h-4 w-4 text-gold" />
            {SITE.phoneDisplay}
          </a>
          <Button size="sm" onClick={() => open()}>
            Записатися
          </Button>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-pearl lg:hidden"
          aria-label={menuOpen ? "Закрити меню" : "Відкрити меню"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-x-0 top-16 bottom-0 z-40 bg-white/95 backdrop-blur-md lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <nav className="container-site flex flex-col gap-1 py-6" aria-label="Мобільна навігація">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-4 font-display text-2xl font-bold text-pearl transition-colors hover:bg-slate-100"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={SITE.phoneHref}
                onClick={() => trackContact("phone")}
                className="mt-2 flex items-center gap-2 px-3 py-2 text-lg font-semibold text-gold"
              >
                <Phone className="h-5 w-5" />
                {SITE.phoneDisplay}
              </a>
              <Button
                size="lg"
                className="mt-4 w-full"
                onClick={() => {
                  setMenuOpen(false);
                  open();
                }}
              >
                Записатися на консультацію
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
