"use client";

import { useEffect } from "react";
import { trackViewContent } from "@/lib/meta-pixel";

/** Отправляет ViewContent при монтировании (используется на странице услуг). */
export default function ViewContentOnMount({ name }: { name: string }) {
  useEffect(() => {
    trackViewContent(name);
  }, [name]);
  return null;
}
