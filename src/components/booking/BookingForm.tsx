"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ChevronDown, Loader2, Phone } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import Button from "@/components/ui/Button";
import { BRANCHES, SERVICES, SITE, formatPrice, serviceBySlug } from "@/lib/data";
import { formatPhone, normalizePhone } from "@/lib/phone";
import { trackLead } from "@/lib/meta-pixel";
import { getAttribution } from "@/lib/utm";

const schema = z.object({
  name: z.string().trim().min(2, "Як вас звати?").max(60, "Занадто довге ім'я"),
  phone: z
    .string()
    .transform(normalizePhone)
    .refine((v) => /^\+380\d{9}$/.test(v), "Введіть номер телефону повністю"),
  service: z.string().min(1, "Оберіть послугу"),
  branch: z.string().optional(),
});

type FormValues = z.input<typeof schema>;

export type BookingPrefill = {
  serviceSlug?: string;
  branchId?: string;
};

export default function BookingForm({
  prefill,
  variant = "modal",
  onDone,
}: {
  prefill?: BookingPrefill;
  variant?: "modal" | "inline";
  onDone?: () => void;
}) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    setError,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      service: prefill?.serviceSlug ?? SERVICES[0].slug,
      branch: prefill?.branchId ?? BRANCHES[0].id,
    },
  });

  const phoneValue = watch("phone");
  const serviceValue = watch("service");
  const service = serviceBySlug(serviceValue);

  const onSubmit = handleSubmit(async (data) => {
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          service: service?.name ?? data.service,
          branch: BRANCHES.find((b) => b.id === data.branch)?.name ?? "",
          attribution: getAttribution(),
          pageUrl: typeof window !== "undefined" ? window.location.href : "",
        }),
      });
      if (!res.ok) throw new Error("lead failed");

      // Lead — строго после успешной отправки заявки
      trackLead({
        contentName: service?.name ?? data.service,
        value: service?.price ?? 0,
        branch: BRANCHES.find((b) => b.id === data.branch)?.name,
      });

      onDone?.();
      router.push("/thank-you");
    } catch {
      setError("root", {
        message: "Не вдалося надіслати заявку. Зателефонуйте нам: " + SITE.phoneDisplay,
      });
    } finally {
      setSubmitting(false);
    }
  });

  const inputCls =
    "h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-[15px] text-pearl placeholder:text-muted transition-colors focus:border-gold/60 focus:outline-none";
  const errorCls = "mt-1.5 text-xs text-red-400";

  return (
    <form onSubmit={onSubmit} noValidate className={variant === "modal" ? "p-6 sm:p-8" : ""}>
      <div className={variant === "modal" ? "" : "rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8"}>
        <div className="mb-6">
          <span className="inline-flex items-center rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
            {SITE.promo}
          </span>
          <h3 className="mt-3 font-display text-2xl font-extrabold text-pearl">Зафіксуйте знижку та оберіть зручний час</h3>
          <p className="mt-1 text-sm text-muted">Адміністратор передзвонить протягом 10 хвилин, відповість на запитання та підбере вільне вікно у зручній клініці.</p>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="bf-name" className="mb-1.5 block text-sm text-silver">
              Ім&apos;я
            </label>
            <input
              id="bf-name"
              type="text"
              autoComplete="name"
              placeholder="Анна"
              className={inputCls}
              {...register("name")}
            />
            {errors.name && <p className={errorCls}>{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="bf-phone" className="mb-1.5 block text-sm text-silver">
              Телефон
            </label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                id="bf-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+380 (___) ___-__-__"
                className={`${inputCls} pl-11`}
                value={phoneValue ?? ""}
                onChange={(e) => setValue("phone", formatPhone(e.target.value), { shouldValidate: false })}
                onBlur={() => setValue("phone", formatPhone(phoneValue ?? ""), { shouldValidate: true })}
              />
            </div>
            {errors.phone && <p className={errorCls}>{errors.phone.message}</p>}
          </div>

          {/* Селекты друг под другом на всю ширину — длинные названия услуг помещаются целиком */}
          <div>
            <label htmlFor="bf-service" className="mb-1.5 block text-sm text-silver">
              Послуга
            </label>
            <div className="relative">
              <select id="bf-service" className={`${inputCls} appearance-none pr-10`} {...register("service")}>
                {SERVICES.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            </div>
          </div>

          <div>
            <label htmlFor="bf-branch" className="mb-1.5 block text-sm text-silver">
              Клініка
            </label>
            <div className="relative">
              <select id="bf-branch" className={`${inputCls} appearance-none pr-10`} {...register("branch")}>
                {BRANCHES.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            </div>
          </div>

          {service && (
            <p className="text-sm text-muted">
              {service.name} · {service.duration} ·{" "}
              <span className="font-semibold text-gold">{formatPrice(service.price)}</span>
            </p>
          )}

          {errors.root && (
            <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {errors.root.message}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" /> Надсилаємо…
              </>
            ) : (
              "Записатися зі знижкою 20%"
            )}
          </Button>

          <p className="text-center text-xs leading-relaxed text-muted">
            Запис ні до чого не зобов&apos;язує. Якщо лікар виявить протипоказання на огляді — консультація безкоштовна.
          </p>
        </div>
      </div>
    </form>
  );
}
