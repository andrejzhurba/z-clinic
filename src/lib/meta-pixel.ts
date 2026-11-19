/**
 * Meta Pixel (Facebook Pixel) — типобезопасная обёртка над fbq.
 * ID пикселя берётся из NEXT_PUBLIC_META_PIXEL_ID.
 * Если ID не задан — все вызовы безопасно no-op (можно работать локально).
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";

export function isPixelEnabled(): boolean {
  return META_PIXEL_ID.length > 0;
}

/** Стандартный сниппет Meta Pixel для внедрения через next/script. */
export function getPixelSnippet(id: string): string {
  return `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${id}');
fbq('track', 'PageView');
`;
}

function fbqSafe(action: string, ...args: unknown[]) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  try {
    window.fbq(action, ...args);
  } catch {
    // пиксель ещё не загрузился — очередь fbq сама доиграет после инициализации
  }
}

/** Стандартное событие (PageView, Lead, Contact, ViewContent...). */
export function trackEvent(event: string, params?: Record<string, unknown>) {
  fbqSafe("track", event, params ?? {});
}

/** Кастомное событие (trackCustom). */
export function trackCustomEvent(name: string, params?: Record<string, unknown>) {
  fbqSafe("trackCustom", name, params ?? {});
}

export function trackPageView(url?: string) {
  fbqSafe("track", "PageView", url ? { url } : {});
}

/** Lead — строго при успешной отправке формы заявки. */
export function trackLead(payload: { contentName: string; value: number; branch?: string }) {
  trackEvent("Lead", {
    content_name: payload.contentName,
    content_category: "teeth_whitening",
    value: payload.value,
    currency: "UAH",
    ...(payload.branch ? { content: payload.branch } : {}),
  });
}

/** Contact — клик по телефону или мессенджеру. */
export function trackContact(channel: "phone" | "whatsapp" | "telegram", branch?: string) {
  trackEvent("Contact", {
    content_name: `contact_${channel}`,
    content_category: branch ?? "general",
  });
}

/** ViewContent — просмотр страницы услуг / клики по видео-результатам. */
export function trackViewContent(contentName: string, params?: Record<string, unknown>) {
  trackEvent("ViewContent", { content_name: contentName, ...params });
}
