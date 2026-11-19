import Link from "next/link";
import { Phone, Send } from "lucide-react";

import CurrentYear from "@/components/layout/CurrentYear";
import { BRANCHES, SERVICES, SITE } from "@/lib/data";

/** Футер — глубокий графитовый якорь внизу страницы (намеренно тёмный). */
export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="font-display text-3xl font-extrabold text-white">
            Z<span className="text-gold">.</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            {SITE.fullName}. Відбілювання та естетика усмішки преміального рівня у трьох клініках Києва.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            Ліцензія МОЗ України №МО-000123 від 12.04.2021. Існують протипоказання, необхідна консультація спеціаліста.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Навігація</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/services" className="text-slate-400 transition-colors hover:text-gold">Послуги та ціни</Link></li>
            <li><Link href="/technologies" className="text-slate-400 transition-colors hover:text-gold">Технології</Link></li>
            <li><Link href="/results" className="text-slate-400 transition-colors hover:text-gold">Результати та відгуки</Link></li>
            <li><Link href="/contacts" className="text-slate-400 transition-colors hover:text-gold">Клініки та контакти</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Послуги</h3>
          <ul className="space-y-2.5 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href="/services" className="text-slate-400 transition-colors hover:text-gold">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Контакти</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={SITE.phoneHref} className="flex items-center gap-2 text-slate-400 transition-colors hover:text-gold">
                <Phone className="h-4 w-4 text-gold" /> {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={SITE.telegram} className="flex items-center gap-2 text-slate-400 transition-colors hover:text-gold">
                <Send className="h-4 w-4 text-gold" /> Telegram: @clinic_z
              </a>
            </li>
            {BRANCHES.map((b) => (
              <li key={b.id} className="text-slate-500">
                {b.name} — {b.address}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © <CurrentYear /> Клініки «Z». Усі права захищено.
          </p>
          <div className="flex gap-5">
            <a href="#" className="transition-colors hover:text-slate-300">Політика конфіденційності</a>
            <a href="#" className="transition-colors hover:text-slate-300">Договір оферти</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
