"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { recognition } from "@/lib/content";
import { clamp } from "@/lib/scroll";
import { ease, fade, Heading, Words } from "./Motion";

const awards = recognition.filter((r) => r.type === "award");
const certs = recognition.filter((r) => r.type === "cert");

const EACH = 0.95; // screens of scrolling per award
const length = EACH * (awards.length - 1) + 0.45;

/** One bar per semester, the Dean's List ones filled. */
function Semesters({ got, of }: { got: number; of: number }) {
  return (
    <div className="mt-7 lg:mt-10">
      <div className="flex gap-2" aria-hidden>
        {Array.from({ length: of }, (_, i) => (
          <span key={i} className="relative h-1.5 w-full max-w-16 bg-silk/20">
            {i < got && (
              <motion.span
                className="absolute inset-0 origin-left bg-silk"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, ease, delay: 0.5 + i * 0.12 }}
              />
            )}
          </span>
        ))}
      </div>
      <p className="mt-3">
        {got} of {of} semesters
      </p>
    </div>
  );
}

function Awards() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);
  const [settled, setSettled] = useState(true);

  useEffect(() => {
    const el = stageRef.current!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let coin: ReturnType<(typeof import("@/lib/coin"))["createCoin"]> | undefined;
    let raf = 0;
    let gone = false;
    const loop = (ms: number) => {
      const y = -el.getBoundingClientRect().top / window.innerHeight;
      const s = clamp(y / EACH, 0, awards.length - 1);
      setActive(Math.round(s));
      setSettled(Math.abs(s - Math.round(s)) < 0.27);
      coin?.frame(s, clamp(1 + y), ms);
      raf = requestAnimationFrame(loop);
    };
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        const font = getComputedStyle(el.querySelector("h3") ?? el).fontFamily;
        Promise.all([import("@/lib/coin"), document.fonts.load(`500 60px ${font}`)])
          .then(([m]) => {
            if (gone) return;
            coin = m.createCoin(
              canvas.current!,
              awards.map((a) => a.medal!),
              font,
              calm,
            );
          })
          .catch(() => {
            /* without WebGL the words stand on their own */
          });
      },
      { rootMargin: "1600px 0px" },
    );
    near.observe(el);
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(loop);
    });
    seen.observe(el);
    const ro = new ResizeObserver(() => coin?.size());
    ro.observe(canvas.current!);
    const move = (e: PointerEvent) =>
      e.pointerType === "mouse" && coin?.point((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      near.disconnect();
      seen.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", move);
      coin?.dispose();
    };
  }, []);

  const a = awards[active];
  return (
    <div ref={stageRef} style={{ height: `${(length + 1) * 100}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-claret bg-[radial-gradient(ellipse_95%_28%_at_50%_29%,#7a1a2d,#330913)] lg:bg-[radial-gradient(ellipse_44%_49%_at_71%_50%,#7a1a2d,#330913)]">
        <canvas ref={canvas} aria-hidden className="absolute inset-x-0 top-0 h-[54%] w-full lg:h-full" />
        <AnimatePresence initial={false}>
          {settled && (
            <motion.div
              key={active}
              initial="down"
              animate="up"
              exit={{ opacity: 0, y: -36, transition: { duration: 0.3, ease: "easeIn" } }}
              className="absolute inset-x-5 top-[56%] sm:inset-x-10 lg:inset-x-auto lg:inset-y-0 lg:left-[3.7vw] lg:flex lg:w-[42vw] lg:flex-col lg:justify-center"
            >
              <h3 className="text-[clamp(2.7rem,6vw,6.6rem)] leading-[1.02] tracking-[-0.035em]">
                <Words text={a.title} />
              </h3>
              <motion.div
                variants={{ down: { opacity: 0, y: 28 }, up: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.9, ease, delay: 0.25 }}
              >
                <p className="mt-3 text-[17px] lg:mt-6 lg:text-xl">
                  {a.org.includes(a.year) ? a.org : `${a.org}, ${a.year}`}
                </p>
                <p className="mt-3 max-w-[34rem] text-[15px] leading-relaxed text-silk/80 lg:mt-4 lg:text-[17px]">
                  {a.description}
                </p>
                {a.semesters && <Semesters got={a.semesters[0]} of={a.semesters[1]} />}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/** The fine line pattern printed on certificates, drawn from its own formula. */
function Rosette({ n, k, depth }: { n: number; k: number; depth: number }) {
  const lines = Array.from({ length: n }, (_, j) => {
    const pts = [];
    for (let i = 0; i <= 240; i++) {
      const t = (i / 240) * Math.PI * 2;
      const r = 150 + depth * Math.sin(k * t + (j / n) * Math.PI * 2) - j * 2.2;
      pts.push(`${(200 + r * Math.cos(t)).toFixed(1)} ${(200 + r * Math.sin(t)).toFixed(1)}`);
    }
    return `M${pts.join("L")}Z`;
  });
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden
      className="rosette pointer-events-none absolute -right-[32%] -top-[14%] w-[112%] opacity-[0.38]"
    >
      {lines.map((d) => (
        <path key={d.slice(0, 40)} d={d} fill="none" stroke="currentColor" strokeWidth="0.7" />
      ))}
    </svg>
  );
}

const papers = [
  { wall: "#0d3527", text: "#eef3ea", n: 16, k: 8, depth: 34 },
  { wall: "#6e1526", text: "#f5ebe6", n: 18, k: 12, depth: 26 },
  { wall: "#131d45", text: "#e9ecf9", n: 14, k: 5, depth: 44 },
];

function Certificate({ i, spread }: { i: number; spread: ReturnType<typeof useTransform<number, number>> }) {
  const c = certs[i];
  const look = papers[i % papers.length];
  const side = i - (certs.length - 1) / 2;
  const tilt = useRef<HTMLDivElement>(null);
  const x = useTransform(spread, (v) => `${side * v * 104}%`);
  const y = useTransform(spread, (v) => Math.abs(side) * v * 34 - (1 - v) * i * 14);
  const rotate = useTransform(spread, (v) => side * (3 + (1 - v) * 4));

  // The card leans towards the pointer, and the light moves across it
  const lean = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const s = tilt.current!.style;
    s.transform = `rotateX(${(0.5 - py) * 13}deg) rotateY(${(px - 0.5) * 15}deg) translateZ(40px)`;
    s.setProperty("--gx", `${px * 100}%`);
    s.setProperty("--gy", `${py * 100}%`);
    s.setProperty("--g", "1");
  };
  const rest = () => {
    const s = tilt.current!.style;
    s.transform = "";
    s.setProperty("--g", "0");
  };

  return (
    <motion.li
      style={{ "--x": x, "--y": y, "--r": rotate, "--z": certs.length - Math.abs(side) } as never}
      className="cert sticky w-full lg:absolute lg:left-1/2 lg:top-0 lg:w-[min(27vw,26rem)]"
      onPointerMove={lean}
      onPointerLeave={rest}
    >
      <div
        ref={tilt}
        className="relative flex aspect-[4/5] flex-col justify-end overflow-hidden p-7 shadow-[0_24px_60px_rgba(26,10,14,0.28)] transition-transform duration-500 ease-out [transform-style:preserve-3d] lg:p-9"
        style={{ backgroundColor: look.wall, color: look.text }}
      >
        <Rosette n={look.n} k={look.k} depth={look.depth} />
        <span
          aria-hidden
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: "var(--g, 0)",
            background: "radial-gradient(circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,.2), transparent 55%)",
          }}
        />
        <div className="relative">
          <h4 className="font-serif text-[clamp(1.9rem,2.35vw,2.5rem)] leading-[1.08] tracking-[-0.02em] [text-wrap:balance]">
            {c.title}
          </h4>
          <p className="mt-4 text-[15px] leading-relaxed opacity-85">{c.description}</p>
          <p className="mt-5 flex justify-between gap-4 text-[15px]">
            <span>{c.issuer}</span>
            <span>{c.year}</span>
          </p>
        </div>
      </div>
    </motion.li>
  );
}

export default function Recognition() {
  const deck = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: deck, offset: ["start 0.85", "start 0.22"] });
  const spread = useTransform(scrollYProgress, (v) => v * v * (3 - 2 * v));

  return (
    <>
      <section id="recognition" data-tone="stage-dark" className="relative z-10 -mt-px bg-claret text-silk">
        <div className="wrap pb-10 pt-10 lg:pb-16">
          <Heading>Recognition</Heading>
        </div>
        <Awards />
      </section>
      <section data-tone="paper" data-nav="recognition" className="section relative z-10 bg-paper lg:overflow-x-clip">
        <div className="wrap">
          <motion.h3 {...fade()} className="text-center text-[clamp(2.8rem,6vw,6rem)] tracking-[-0.03em]">
            Certificates
          </motion.h3>
          <ul
            ref={deck}
            className="relative mx-auto mt-12 max-w-[26rem] space-y-6 lg:mt-20 lg:h-[calc(min(27vw,26rem)*1.25+5rem)] lg:max-w-none lg:space-y-0"
            style={{ perspective: "1600px" }}
          >
            {certs.map((c, i) => (
              <Certificate key={c.title} i={i} spread={spread} />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
