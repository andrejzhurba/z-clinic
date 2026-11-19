"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/utm";

/** Сохраняет UTM/fbclid из URL при каждом заходе на сайт. */
export default function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
