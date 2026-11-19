import { NextResponse } from "next/server";
import { z } from "zod";

/**
 * Приём заявок с сайта.
 * 1. Серверная валидация (Zod).
 * 2. Мгновенное уведомление администраторов через Telegram Bot API.
 * 3. Опциональная отправка в CRM (CRM_WEBHOOK_URL) — единый JSON-контракт.
 * Заявка всегда сохраняет себя в лог сервера, чтобы не терять лиды при
 * недоступности внешних сервисов.
 */

const leadSchema = z.object({
  name: z.string().trim().min(2).max(60),
  phone: z.string().regex(/^\+380\d{9}$/, "Некоректний телефон"),
  service: z.string().trim().min(1).max(200),
  branch: z.string().trim().max(200).optional(),
  attribution: z.record(z.string(), z.string()).optional(),
  pageUrl: z.string().max(500).optional(),
});

function formatUtm(attribution?: Record<string, string>): string {
  if (!attribution) return "нет";
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid"];
  const parts = keys.filter((k) => attribution[k]).map((k) => `${k}=${attribution[k]}`);
  return parts.length ? parts.join("\n") : "нет";
}

async function sendTelegram(text: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return false;
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function sendToCrm(payload: unknown): Promise<void> {
  const url = process.env.CRM_WEBHOOK_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    // CRM недоступна — заявка уже залогирована и отправлена в Telegram
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Validation failed", issues: parsed.error.issues },
      { status: 422 },
    );
  }

  const lead = parsed.data;
  const createdAt = new Date().toISOString();

  // Логируем на сервере — подстраховка от потери лидов
  console.log("[lead]", JSON.stringify({ ...lead, createdAt }));

  const telegramText = [
    "Нова заявка — клініки Z",
    `Ім'я: ${lead.name}`,
    `Телефон: ${lead.phone}`,
    `Послуга: ${lead.service}`,
    lead.branch ? `Клініка: ${lead.branch}` : null,
    `Джерело: ${formatUtm(lead.attribution)}`,
    lead.pageUrl ? `Сторінка: ${lead.pageUrl}` : null,
    `Час: ${createdAt}`,
  ]
    .filter(Boolean)
    .join("\n");

  const [telegramSent] = await Promise.all([
    sendTelegram(telegramText),
    sendToCrm({ ...lead, createdAt, source: "clinic-z-site" }),
  ]);

  return NextResponse.json({ ok: true, telegramSent });
}
