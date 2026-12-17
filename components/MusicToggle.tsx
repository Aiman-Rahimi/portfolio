"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";
import { Music } from "lucide-react";

const LOUD = 0.6;

/**
 * Background music. It starts by itself where the browser allows sound; most only do after the first
 * tap, click or key, so it starts then. Turning it off is remembered.
 */
export default function MusicToggle() {
  const audio = useRef<HTMLAudioElement>(null);
  const fader = useRef<{ stop: () => void }>();
  const [playing, setPlaying] = useState(false);

  const fadeTo = (v: number, done?: () => void) => {
    const a = audio.current!;
    fader.current?.stop();
    fader.current = animate(a.volume, v, {
      duration: v ? 2.5 : 0.8,
      ease: "linear",
      onUpdate: (n) => (a.volume = Math.min(1, Math.max(0, n))),
      onComplete: done,
    });
  };
  const start = useCallback(async () => {
    const a = audio.current;
    if (!a) return false;
    if (a.paused) a.volume = 0;
    try {
      await a.play();
    } catch {
      return false;
    }
    setPlaying(true);
    fadeTo(LOUD);
    return true;
  }, []);

  useEffect(() => {
    let off = false;
    try {
      off = localStorage.getItem("music") === "off";
    } catch {
      /* private window */
    }
    const a = audio.current!;
    const events = ["pointerup", "touchend", "keydown"] as const;
    const stop = () => events.forEach((e) => window.removeEventListener(e, first));
    const first = async (e: Event) => {
      // The music button speaks for itself
      if ((e.target as Element | null)?.closest?.("[data-music]")) return stop();
      if (!a.paused || (await start())) stop();
    };
    if (!off) {
      start().then((ok) => ok || events.forEach((e) => window.addEventListener(e, first)));
    }
    // Quiet while the visitor is in another tab
    let held = false;
    const tab = () => {
      if (document.hidden && !a.paused) {
        held = true;
        a.pause();
      } else if (!document.hidden && held) {
        held = false;
        a.play().catch(() => setPlaying(false));
      }
    };
    document.addEventListener("visibilitychange", tab);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", tab);
      fader.current?.stop();
    };
  }, [start]);

  const toggle = () => {
    try {
      localStorage.setItem("music", playing ? "off" : "on");
    } catch {
      /* private window */
    }
    if (!playing) return void start();
    setPlaying(false);
    fadeTo(0, () => audio.current?.pause());
  };

  return (
    <div data-music className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <audio ref={audio} src="/audio/bg-music.mp3" loop preload="none" />
      <button
        onClick={toggle}
        title={playing ? "Pause music" : "Play music"}
        aria-label={playing ? "Pause background music" : "Play background music"}
        className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-500 ${
          playing
            ? "bg-wine text-silk"
            : "bg-silk text-ink shadow-[0_2px_14px_rgba(20,2,6,0.18)] hover:bg-wine hover:text-silk"
        }`}
      >
        {playing ? (
          <span aria-hidden className="flex h-4 items-end gap-[3px]">
            {[0, 0.35, 0.15, 0.5].map((d) => (
              <span key={d} className="bar h-full w-[2px] bg-current" style={{ animationDelay: `-${d}s` }} />
            ))}
          </span>
        ) : (
          <Music size={18} strokeWidth={1.5} />
        )}
      </button>
    </div>
  );
}
