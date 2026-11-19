"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import { getPixelSnippet, isPixelEnabled, META_PIXEL_ID, trackPageView } from "@/lib/meta-pixel";

/**
 * Инициализация Meta Pixel + SPA-PageView.
 * Next.js App Router не перезагружает документ при переходах,
 * поэтому PageView досылаем вручную на каждое изменение пути.
 */
export default function MetaPixelProvider() {
  return (
    <Suspense fallback={null}>
      <PixelInner />
    </Suspense>
  );
}

function PixelInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const firstRender = useRef(true);

  useEffect(() => {
    if (!isPixelEnabled()) return;
    if (firstRender.current) {
      // первый PageView уже отправлен сниппетом при загрузке
      firstRender.current = false;
      return;
    }
    const query = searchParams.toString();
    trackPageView(window.location.origin + pathname + (query ? `?${query}` : ""));
  }, [pathname, searchParams]);

  if (!isPixelEnabled()) return null;

  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {getPixelSnippet(META_PIXEL_ID)}
    </Script>
  );
}
