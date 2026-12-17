"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Project, projects } from "@/lib/content";
import { Photo } from "@/lib/photos";
import { clamp, scroller } from "@/lib/scroll";
import Lightbox from "./Lightbox";
import { ease, Pic, Words } from "./Motion";

/** Each project brings its own room: wall colour, text colour. */
const rooms = [
  { wall: "#0d3527", text: "#eef3ea" },
  { wall: "#dde3d2", text: "#16281c" },
  { wall: "#a8431c", text: "#fff3e8" },
  { wall: "#131d45", text: "#e9ecf9" },
  { wall: "#d5daec", text: "#141b3c" },
];
const title = { wall: "#f8f5f1", text: "#1a1214" };

// Scroll lengths in screens: the title, then one stretch per project
const LEAD = 1.15;
const EACH = 1.2;
const TAIL = 0.35;
const total = LEAD + EACH * (projects.length - 1) + TAIL;

const phoneShots = ["Charging map", "Home screen", "Charging session"].map(
  (c) => projects[0].photos.find((p) => p.caption === c)!.src,
);

function Links({ p, children }: { p: Project; children: React.ReactNode }) {
  const links = [
    ["Live site", p.demo],
    ["Code", p.github],
    ["Promo video", p.promoVideo],
    ["Poster", p.poster],
    ["Thesis", p.thesisReport],
    ["Research paper", p.researchPaper],
  ].filter((l): l is [string, string] => !!l[1]);
  return (
    <div className="no-bar mt-1 flex gap-x-6 whitespace-nowrap text-[15px] max-lg:overflow-x-auto lg:flex-wrap lg:mt-5 lg:gap-x-7">
      {children}
      {links.map(([label, href]) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" className="link">
          {label}
          <span className="sr-only">, {p.title}</span>
        </a>
      ))}
    </div>
  );
}

export default function Projects() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const marks = useRef<(HTMLSpanElement | null)[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const [active, setActive] = useState(-1);
  const [settled, setSettled] = useState(false);
  const [flat, setFlat] = useState(false);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    const el = section.current!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stage: Awaited<ReturnType<typeof make>> | undefined;
    let raf = 0;
    let gone = false;
    let last = -2;

    async function make() {
      const { createStage } = await import("@/lib/stage");
      return createStage(
        canvas.current!,
        phoneShots,
        projects.slice(1).map((p) => ({ screens: p.photos.slice(0, 4).map((x) => x.src) })),
        calm,
      );
    }
    const where = () => {
      const v = window.innerHeight;
      const y = -el.getBoundingClientRect().top / v;
      return y < LEAD ? -1 + Math.max(0, y) / LEAD : Math.min(projects.length - 1, (y - LEAD) / EACH);
    };
    const loop = (ms: number) => {
      const s = where();
      const now = s < -0.34 ? -1 : clamp(Math.round(s), 0, projects.length - 1);
      if (now !== last) setActive((last = now));
      // The words step aside while the devices change places
      setSettled(s > -0.3 && Math.abs(s - Math.round(s)) < 0.28);
      const h = heading.current;
      if (h) {
        const k = clamp((s + 0.66) / 0.3);
        h.style.opacity = String(1 - k);
        h.style.transform = `scale(${1 + k * 0.22})`;
      }
      marks.current.forEach((m, i) => m && (m.style.transform = `scaleX(${clamp(s - i + 0.5)})`));
      stage?.frame(s, ms);
      raf = requestAnimationFrame(loop);
    };

    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        make()
          .then((s) => {
            if (gone) s.dispose();
            else stage = s;
          })
          .catch(() => setFlat(true));
      },
      { rootMargin: "1800px 0px" },
    );
    near.observe(el);
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(loop);
    });
    seen.observe(el);
    const ro = new ResizeObserver(() => stage?.size());
    ro.observe(canvas.current!);
    const move = (e: PointerEvent) =>
      e.pointerType === "mouse" && stage?.point((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      near.disconnect();
      seen.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", move);
      stage?.dispose();
    };
  }, []);

  const goTo = (i: number) => {
    const top = section.current!.getBoundingClientRect().top + window.scrollY + (LEAD + EACH * i) * window.innerHeight;
    if (scroller.lenis) scroller.lenis.scrollTo(top, { duration: 1.6 });
    else window.scrollTo({ top });
  };
  const open = (p: Project) => {
    setPhotos(p.photos);
    setIndex(0);
  };

  const room = active < 0 ? title : rooms[active];
  const p = active < 0 ? null : projects[active];
  const right = active === 2 || active === 4; // text goes opposite the device

  return (
    <section
      ref={section}
      id="projects"
      data-tone={active < 0 || active === 1 || active === 4 ? "stage-light" : "stage-dark"}
      className="relative z-10"
      style={{ height: `${(total + 1) * 100}vh`, backgroundColor: room.wall }}
    >
      <div
        className="sticky top-0 h-[100svh] overflow-hidden transition-colors duration-1000"
        style={{ backgroundColor: room.wall, color: room.text }}
      >
        <h2
          ref={heading}
          className="absolute inset-x-0 top-[27%] text-center text-[clamp(4.6rem,19.5vw,24rem)] leading-none tracking-[-0.05em] lg:top-[24%]"
        >
          Projects
        </h2>

        <canvas ref={canvas} aria-hidden className="absolute inset-x-0 top-0 h-[52%] w-full lg:h-full" />
        {flat && p && (
          <div
            className="absolute inset-x-6 top-20 h-[38%] lg:inset-x-auto lg:top-[18%] lg:h-[64%] lg:w-[54%]"
            style={right ? { left: "4%" } : { right: "4%" }}
          >
            <Pic src={p.photos[0].src} alt={p.photos[0].alt} sizes="60vw" className="object-contain" />
          </div>
        )}

        {p && (
          <button
            data-cursor="Open"
            aria-label={`Open ${p.title} screens`}
            onClick={() => open(p)}
            className={`absolute inset-x-0 top-20 h-[42%] lg:top-[14%] lg:h-[68%] lg:w-[52%] ${right ? "lg:right-auto" : "lg:left-auto"}`}
          />
        )}

        <AnimatePresence initial={false}>
          {p && settled && (
            <motion.article
              key={p.title}
              initial="down"
              animate="up"
              exit={{ opacity: 0, y: -40, transition: { duration: 0.35, ease: "easeIn" } }}
              className={`absolute inset-x-5 top-[52%] sm:inset-x-10 lg:pointer-events-none lg:inset-y-0 lg:flex lg:w-[31vw] lg:max-w-[34rem] lg:flex-col lg:justify-center lg:[&_a]:pointer-events-auto lg:[&_button]:pointer-events-auto ${
                right ? "lg:left-auto lg:right-[4.5vw]" : "lg:left-[3.7vw] lg:right-auto"
              }`}
            >
              <h3 className="whitespace-nowrap text-[clamp(2.9rem,6.5vw,7.4rem)] leading-none tracking-[-0.04em]">
                <Words text={p.title} delay={0.15} />
              </h3>
              <motion.div
                variants={{ down: { opacity: 0, y: 30 }, up: { opacity: 1, y: 0 } }}
                transition={{ duration: 1, ease, delay: 0.35 }}
              >
                <p className="mt-3 text-[14.5px] leading-[1.45] lg:mt-7 [@media(max-width:1023px)_and_(max-height:740px)]:line-clamp-6 lg:text-[17px] lg:leading-[1.6]">
                  {p.description}
                </p>
                <p className="mt-2 text-[14.5px] opacity-80 lg:mt-5 lg:text-[15px] [@media(max-width:1023px)_and_(max-height:740px)]:hidden">
                  {p.tech.join(", ")}
                </p>
                <Links p={p}>
                  <button className="link" onClick={() => open(p)}>
                    All {p.photos.length} screens
                  </button>
                </Links>
              </motion.div>
            </motion.article>
          )}
        </AnimatePresence>

        <nav
          aria-label="Projects"
          className={`absolute inset-x-5 bottom-3 flex gap-2 pr-16 transition-opacity duration-700 sm:inset-x-10 sm:gap-4 lg:inset-x-[3.7vw] lg:bottom-7 lg:pr-20 ${
            active < 0 ? "pointer-events-none opacity-0" : ""
          }`}
        >
          {projects.map((x, i) => (
            <button
              key={x.title}
              onClick={() => goTo(i)}
              aria-label={x.title}
              aria-current={i === active ? "true" : undefined}
              tabIndex={active < 0 ? -1 : 0}
              className={`min-h-11 flex-1 text-left text-[15px] transition-opacity duration-500 ${
                i === active ? "" : "opacity-65 hover:opacity-100"
              }`}
            >
              <span className="relative block h-px bg-current/25">
                <span className="absolute inset-0 bg-current opacity-25" />
                <span
                  ref={(m) => {
                    marks.current[i] = m;
                  }}
                  className="absolute inset-x-0 -top-px h-[3px] origin-left bg-current"
                  style={{ transform: "scaleX(0)" }}
                />
              </span>
              <span className="mt-2.5 hidden lg:block">{x.title}</span>
            </button>
          ))}
        </nav>
      </div>

      <Lightbox photos={photos} index={index} onChange={setIndex} />
    </section>
  );
}
