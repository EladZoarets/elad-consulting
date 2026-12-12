"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { track } from "@vercel/analytics";
import type { Locale } from "@/lib/i18n";
import type { VideoSources } from "@/lib/videos";

const NARROW = "(max-width: 767px)";
const REDUCE = "(prefers-reduced-motion: reduce)";

const labels = {
  he: { soundOn: "הפעלת שמע", soundOff: "השתקת שמע", play: "ניגון הסרטון" },
  en: { soundOn: "Turn sound on", soundOff: "Turn sound off", play: "Play video" },
} as const;

export function Film({
  sources,
  variant,
  locale,
  label,
  watch = false,
}: {
  sources: VideoSources;
  variant: "hero" | "case";
  locale: Locale;
  label: string;
  watch?: boolean;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mutedRef = useRef(true);
  const played = useRef(false);
  const marks = useRef(new Set<number>());
  const [armed, setArmed] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [playRequest, setPlayRequest] = useState(false);
  const copy = labels[locale];
  const hero = variant === "hero";

  useEffect(() => {
    const narrow = window.matchMedia(NARROW);
    const motion = window.matchMedia(REDUCE);
    let observer: IntersectionObserver | null = null;

    const arm = () => setArmed(true);

    const setup = () => {
      observer?.disconnect();
      observer = null;
      const reduceMotion = motion.matches;
      setReduced(reduceMotion);
      if (hero && reduceMotion) {
        videoRef.current?.pause();
        setPlaying(false);
        return;
      }
      const lazy = !hero || narrow.matches;
      if (!lazy) {
        arm();
        return;
      }
      const node = boxRef.current;
      if (!node) return;
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            arm();
            observer?.disconnect();
          }
        },
        { threshold: 0.25 },
      );
      observer.observe(node);
    };

    setup();
    narrow.addEventListener("change", setup);
    motion.addEventListener("change", setup);
    return () => {
      observer?.disconnect();
      narrow.removeEventListener("change", setup);
      motion.removeEventListener("change", setup);
    };
  }, [hero]);

  useEffect(() => {
    if (hero) return;
    const onStart = () => {
      const node = videoRef.current;
      setArmed(true);
      if (!node) return;
      mutedRef.current = false;
      setMuted(false);
      node.muted = false;
      node.play().then(() => setPlaying(true)).catch(() => {
        node.muted = true;
        mutedRef.current = true;
        setMuted(true);
        node.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      });
    };
    window.addEventListener("play-case-video", onStart);
    return () => window.removeEventListener("play-case-video", onStart);
  }, [hero]);

  const noteProgress = () => {
    const node = videoRef.current;
    if (!watch || !node || !node.duration) return;
    const ratio = node.currentTime / node.duration;
    for (const percent of [25, 50, 75, 100]) {
      if (ratio + 0.001 >= percent / 100 && !marks.current.has(percent)) {
        marks.current.add(percent);
        track("video_progress", { percent, locale });
      }
    }
  };

  const notePlay = () => {
    if (!watch || played.current) return;
    played.current = true;
    track("video_play", { locale });
  };

  useEffect(() => {
    const node = videoRef.current;
    if (!node || !armed || !hero || reduced) return;
    node.muted = mutedRef.current;
    node.load();
    const play = () => {
      node.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    };
    node.addEventListener("loadeddata", play, { once: true });
    play();
    return () => node.removeEventListener("loadeddata", play);
  }, [armed, hero, reduced]);

  useEffect(() => {
    const node = videoRef.current;
    if (!node || !playRequest || !armed) return;
    node.muted = mutedRef.current;
    node.load();
    const play = () => {
      node.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    };
    node.addEventListener("loadeddata", play, { once: true });
    play();
    return () => node.removeEventListener("loadeddata", play);
  }, [playRequest, armed]);

  const toggleSound = () => {
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    if (videoRef.current) videoRef.current.muted = next;
  };

  return (
    <div ref={boxRef} className="relative bg-bg">
      <video
        ref={videoRef}
        className="aspect-video w-full bg-bg"
        poster={sources.poster}
        preload="none"
        playsInline
        muted={hero ? muted : undefined}
        loop={hero}
        controls={!hero}
        aria-label={label}
        onPlay={notePlay}
        onTimeUpdate={noteProgress}
        onEnded={noteProgress}
      >
        {armed || !hero ? (
          <>
            <source src={sources.webm} type="video/webm" />
            <source src={sources.mp4} type="video/mp4" />
          </>
        ) : null}
      </video>
      {hero && reduced && !playing ? (
        <button
          type="button"
          onClick={() => {
            setArmed(true);
            setPlayRequest(true);
          }}
          aria-label={copy.play}
          className="absolute left-1/2 top-1/2 inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-human-fill text-on-human"
        >
          <svg width="16" height="18" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
            <path d="M1 1.2v13.6L13 8 1 1.2Z" />
          </svg>
        </button>
      ) : null}
      {hero ? (
        <button
          type="button"
          onClick={toggleSound}
          aria-label={muted ? copy.soundOn : copy.soundOff}
          aria-pressed={!muted}
          className="absolute bottom-3 left-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-bg/90 text-fg"
        >
          {muted ? <VolumeX size={18} strokeWidth={1.75} aria-hidden="true" /> : <Volume2 size={18} strokeWidth={1.75} aria-hidden="true" />}
        </button>
      ) : null}
    </div>
  );
}
