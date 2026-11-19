import type { Metadata } from "next";

import BranchCard from "@/components/branches/BranchCard";
import QuickContacts from "@/components/contacts/QuickContacts";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { BRANCHES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Клініки та контакти — адреси, телефони, маршрути",
  description:
    "Три клініки Z у Києві: Поділ, Печерськ, Оболонь. Адреси, графіки роботи, телефони, WhatsApp і Telegram, кнопки побудови маршруту в навігаторі.",
};

export default function ContactsPage() {
  return (
    <>
      <PageHero
        eyebrow="Клініки та контакти"
        title="Три клініки Z у центрі Києва"
        subtitle="Щодня з 9:00 до 21:00. Запис за телефоном, у месенджері або через форму на сайті."
      />

      <section className="pt-14">
        <div className="container-site">
          <Reveal>
            <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/media/clinic-exterior.webp"
                alt="Пацієтка біля входу до клініки Z-Aesthetic Dental — сучасна локація в діловому центрі Києва"
                className="h-64 w-full object-cover object-[center_28%] sm:h-80"
              />
              <figcaption className="px-5 py-4 text-sm text-muted">
                Клініки Z — у ділових центрах міста: скляні фасади, зручні вход і атмосфера, з якої починається сервіс.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container-site space-y-6">
          {BRANCHES.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.05}>
              <BranchCard branch={b} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-12">
        <QuickContacts />
      </section>
    </>
  );
}
