"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { activities, Activity } from "@/lib/content";
import { lock } from "@/lib/scroll";
import Lightbox from "./Lightbox";
import { ease, fade, Heading, Pic } from "./Motion";
import Overlay from "./Overlay";

function Detail({ a, onClose, onPhoto }: { a: Activity; onClose: () => void; onPhoto: (i: number) => void }) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    return () => back?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={a.title}
      className="fixed inset-0 z-[80] flex items-end justify-center bg-[#150307]/70 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      onClick={onClose}
    >
      <motion.div
        data-lenis-prevent
        className="relative max-h-[88svh] w-full max-w-4xl overflow-y-auto bg-paper p-6 sm:p-14"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        exit={{ opacity: 0, transition: { duration: 0.25 } }}
        transition={{ duration: 0.9, ease }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtn}
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center sm:right-6 sm:top-6"
        >
          <X size={22} strokeWidth={1.5} />
        </button>
        <p className="pr-12 text-muted">
          {a.category}, {a.date}
        </p>
        <h3 className="mt-3 pr-6 text-4xl sm:text-5xl">{a.title}</h3>
        <p className="mt-5 text-muted">
          {a.location}
          {a.people && <span className="block">{a.people}</span>}
        </p>
        <p className="mt-6 max-w-[42rem] text-lg text-soft">{a.description}</p>
        <div className="mt-9 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
          {a.photos.map((p, i) => (
            <button
              key={p.src}
              onClick={() => onPhoto(i)}
              aria-label={`Open photo: ${p.caption}`}
              className="group relative aspect-[4/5] overflow-hidden bg-line"
            >
              <Pic
                src={p.src}
                sizes="(min-width: 640px) 280px, 45vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-[1.05]"
              />
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

const N = activities.length;
const wrap = (v: number) => ((v % N) + N) % N;
const ANGLE = (17 * Math.PI) / 180;

export default function Life() {
  const [detail, setDetail] = useState<number | null>(null);
  const [photo, setPhoto] = useState<number | null>(null);
  const [front, setFront] = useState(0);
  const ring = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const spin = useRef({ pos: 0, v: 0, target: null as number | null, held: false, rest: false });

  useEffect(() => {
    if (detail === null || photo !== null) return;
    lock(true);
    const key = (e: KeyboardEvent) => e.key === "Escape" && setDetail(null);
    document.addEventListener("keydown", key);
    return () => {
      lock(false);
      document.removeEventListener("keydown", key);
    };
  }, [detail, photo]);

  // The photographs hang on the inside of a slowly turning drum. Drag it, throw it, it keeps its momentum.
  useEffect(() => {
    const el = ring.current!;
    const s = spin.current;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let before = 0;
    let shown = -1;
    const pitch = () => cards.current[0]!.offsetWidth * 1.09;

    const draw = (ms: number) => {
      const dt = Math.min(0.05, (ms - before) / 1000 || 0.016);
      before = ms;
      if (!s.held) {
        if (s.target !== null) {
          s.pos += (s.target - s.pos) * (1 - Math.exp(-dt * 5));
          if (Math.abs(s.target - s.pos) < 0.002) s.target = null;
        } else {
          const idle = calm || s.rest ? 0 : 0.16;
          s.v += (idle - s.v) * (1 - Math.exp(-dt * 1.7));
          s.pos += s.v * dt;
        }
      }
      const radius = pitch() / ANGLE;
      cards.current.forEach((c, i) => {
        if (!c) return;
        const o = wrap(i - s.pos + N / 2) - N / 2;
        const a = o * ANGLE;
        c.style.transform = `translate3d(${Math.sin(a) * radius}px,0,${(1 - Math.cos(a)) * radius}px) rotateY(${-a}rad)`;
        c.style.visibility = Math.abs(o) > N / 2 - 0.08 ? "hidden" : "visible";
      });
      const f = wrap(Math.round(s.pos));
      if (f !== shown) setFront((shown = f));
      raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      before = 0;
      if (e.isIntersecting) raf = requestAnimationFrame(draw);
    });
    io.observe(el);

    const d = { on: false, moved: false, x: 0, last: 0, t: 0 };
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      Object.assign(d, { on: true, moved: false, x: e.clientX, last: e.clientX, t: e.timeStamp });
    };
    const move = (e: PointerEvent) => {
      if (!d.on) return;
      if (!d.moved && Math.abs(e.clientX - d.x) > 6) {
        d.moved = true;
        s.held = true;
        s.target = null;
        s.v = 0;
      }
      if (!d.moved) return;
      const step = -(e.clientX - d.last) / pitch();
      const dt = Math.max(8, e.timeStamp - d.t) / 1000;
      s.pos += step;
      s.v = s.v * 0.7 + (step / dt) * 0.3;
      Object.assign(d, { last: e.clientX, t: e.timeStamp });
    };
    const up = () => {
      d.on = false;
      s.held = false;
      s.v = Math.max(-7, Math.min(7, s.v));
    };
    const click = (e: MouseEvent) => {
      if (!d.moved) return;
      d.moved = false;
      e.stopPropagation();
      e.preventDefault();
    };
    const enter = (e: PointerEvent) => e.pointerType === "mouse" && (s.rest = true);
    const leave = () => (s.rest = false);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("click", click, true);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("click", click, true);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  const turn = (d: number) => {
    const s = spin.current;
    s.target = Math.round(s.target ?? s.pos) + d;
  };
  const bring = (i: number) => {
    const s = spin.current;
    s.target = s.pos + (wrap(i - s.pos + N / 2) - N / 2);
  };
  const arrow = "fill h-14 min-h-0 w-14 !px-0 border border-ink/25 hover:text-silk [--fill:#6e1526]";
  const a = activities[front];

  return (
    <section id="life" data-tone="paper" className="section relative z-10 overflow-hidden bg-paper">
      <div className="wrap">
        <Heading>Life outside work</Heading>
      </div>

      <motion.div
        {...fade()}
        ref={ring}
        data-cursor="Drag"
        className="relative mt-12 h-[var(--h)] cursor-grab touch-pan-y select-none active:cursor-grabbing lg:mt-16"
        style={{ perspective: "1500px", "--h": "clamp(17rem, min(80vw, 56svh), 38rem)" } as React.CSSProperties}
      >
        <div className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]">
          {activities.map((x, i) => (
            <button
              key={x.title}
              ref={(c) => {
                cards.current[i] = c;
              }}
              onClick={() => setDetail(i)}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && bring(i)}
              aria-label={`${x.title}, ${x.date}`}
              className="pointer-events-auto absolute left-1/2 top-0 -ml-[calc(var(--h)*0.39)] h-full w-[calc(var(--h)*0.78)] overflow-hidden bg-line [backface-visibility:hidden]"
            >
              <Pic src={x.photos[0].src} sizes="(min-width: 1024px) 400px, 60vw" />
            </button>
          ))}
        </div>
      </motion.div>

      <div className="wrap mt-14 flex min-h-[9.5rem] flex-col items-center justify-between gap-8 text-center lg:mt-20 lg:flex-row lg:items-end lg:text-left">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={front}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16, transition: { duration: 0.18 } }}
            transition={{ duration: 0.6, ease }}
            className="max-w-[46rem]"
          >
            <h3 className="text-[clamp(2rem,3.8vw,3.8rem)]">{a.title}</h3>
            <p className="mt-3 text-lg text-muted">
              {a.date}, {a.location}
            </p>
          </motion.div>
        </AnimatePresence>
        <div className="flex flex-shrink-0 gap-3 lg:mb-2 lg:mr-12">
          <button onClick={() => turn(-1)} aria-label="Previous activity" className={arrow}>
            <ChevronLeft size={22} strokeWidth={1.5} />
          </button>
          <button onClick={() => turn(1)} aria-label="Next activity" className={arrow}>
            <ChevronRight size={22} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <Overlay>
        {detail !== null && (
          <Detail key="detail" a={activities[detail]} onClose={() => setDetail(null)} onPhoto={setPhoto} />
        )}
      </Overlay>
      <Lightbox photos={detail !== null ? activities[detail].photos : []} index={photo} onChange={setPhoto} />
    </section>
  );
}
