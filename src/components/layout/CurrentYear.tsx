"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Год вычисляется только на клиенте (getServerSnapshot стабилен) —
 * Next 16 (Cache Components) запрещает `new Date()` при пререндере.
 */
export default function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );
  return <>{year}</>;
}
