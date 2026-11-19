"use client";

import { ChevronsLeftRight } from "lucide-react";
import { useCallback, useRef, useState } from "react";

/**
 * Интерактивный слайдер «До / После» с перетягиваемым ползунком.
 * Поддержка мыши, касаний и клавиатуры (стрелки), aria-роли.
 */
export default function BeforeAfterSlider({
  before,
  after,
  alt,
  labelBefore = "До",
  labelAfter = "Після",
}: {
  before: string;
  after: string;
  alt: string;
  labelBefore?: string;
  labelAfter?: string;
}) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(Math.max(pct, 0), 100));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/3] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-2xl border border-slate-200"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {/* После — базовый слой */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={after} alt={`${alt} — після`} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
      {/* До — обрезается по позиции ползунка */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before} alt={`${alt} — до`} draggable={false} className="h-full w-full object-cover" />
      </div>

      {/* метки */}
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700 backdrop-blur">
        {labelBefore}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
        {labelAfter}
      </span>

      {/* линия + ручка */}
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${position}%` }}>
        <div className="absolute inset-y-0 -ml-px w-0.5 bg-white/90" />
        <div
          role="slider"
          tabIndex={0}
          aria-label="Порівняння до та після"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${labelBefore}: ${Math.round(100 - position)}%, ${labelAfter}: ${Math.round(position)}%`}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPosition((p) => Math.max(p - 5, 0));
            if (e.key === "ArrowRight") setPosition((p) => Math.min(p + 5, 100));
          }}
          className="pointer-events-auto absolute top-1/2 -ml-5 flex h-10 w-10 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-slate-300 bg-white text-slate-900 shadow-card"
        >
          <ChevronsLeftRight className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
