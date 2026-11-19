"use client";

import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { trackViewContent } from "@/lib/meta-pixel";

/**
 * Лёгкий кастомный плеер вертикальных видео 9:16 (Reels/Stories-формат).
 * — автоплей без звука при попадании в viewport (опционально);
 * — воспроизведение по клику, свои контролы, без сторонних iframe;
 * — ViewContent при первом просмотре.
 */
export default function VerticalVideoPlayer({
  src,
  poster,
  title,
  subtitle,
  autoPlayInView = false,
  trackContentName,
}: {
  src: string;
  poster: string;
  title: string;
  subtitle?: string;
  autoPlayInView?: boolean;
  trackContentName?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const trackedRef = useRef(false);

  const trackOnce = useCallback(() => {
    if (trackedRef.current || !trackContentName) return;
    trackedRef.current = true;
    trackViewContent(trackContentName);
  }, [trackContentName]);

  // Автоплей без звука, когда карточка в зоне видимости
  useEffect(() => {
    if (!autoPlayInView) return;
    const el = containerRef.current;
    const video = videoRef.current;
    if (!el || !video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.muted = true;
          setMuted(true);
          video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        } else {
          video.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.65 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [autoPlayInView]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    trackOnce();
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    video.currentTime = ratio * video.duration;
  };

  return (
    <div
      ref={containerRef}
      className="group relative aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card"
      onClick={toggle}
      role="button"
      tabIndex={0}
      aria-label={`Відео: ${title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted={muted}
        loop
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover"
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration) setProgress((v.currentTime / v.duration) * 100);
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      {/* градиент для читаемости подписей */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />

      {/* центральная кнопка play/pause */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
          playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"
        }`}
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-glow-gold backdrop-blur transition-transform duration-200 group-hover:scale-105">
          {playing ? <Pause className="h-7 w-7" /> : <Play className="ml-1 h-7 w-7" />}
        </span>
      </div>

      {/* нижняя панель */}
      <div className="absolute inset-x-0 bottom-0 p-4">
        <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-white/20" onClick={(e) => { e.stopPropagation(); seek(e); }}>
          <div className="h-full rounded-full bg-gold transition-[width] duration-150" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="font-display text-base font-bold leading-snug text-white">{title}</p>
            {subtitle && <p className="mt-0.5 text-xs text-white/80">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Увімкнути звук" : "Вимкнути звук"}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-900/60 text-white backdrop-blur transition-colors hover:bg-slate-900/80"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
