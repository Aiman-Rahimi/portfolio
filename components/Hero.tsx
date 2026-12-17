"use client";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Silk from "./Silk";
import { Pic } from "./Motion";

const wait = (d: number) => ({ "--d": `${d}s` }) as React.CSSProperties;

/** The name stands behind him, the silk behind both. They part as the page scrolls. */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const left = useTransform(p, [0, 1], ["0vw", "-24vw"]);
  const right = useTransform(p, [0, 1], ["0vw", "24vw"]);
  const scale = useTransform(p, [0, 1], [1, 1.14]);
  const dim = useTransform(p, [0.25, 1], [0, 0.6]);
  const text = useTransform(p, [0, 0.35], [1, 0]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 18 });
  const sy = useSpring(my, { stiffness: 50, damping: 18 });
  const manX = useTransform(sx, (v) => v * -16);
  const manY = useTransform(sy, (v) => v * -8);
  const nameX = useTransform(sx, (v) => v * 26);
  const nameY = useTransform(sy, (v) => v * 12);

  useEffect(() => {
    if (still) return;
    const fn = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx.set((e.clientX / innerWidth) * 2 - 1);
      my.set((e.clientY / innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", fn, { passive: true });
    return () => window.removeEventListener("pointermove", fn);
  }, [still, mx, my]);

  return (
    <section ref={ref} id="home" data-tone="silk" className="relative h-[200svh]">
      <div className="sticky top-0 h-[100svh] min-h-[34rem] overflow-hidden bg-claret text-silk">
        <Silk />

        <motion.h1
          style={{ x: nameX, y: nameY }}
          className="absolute inset-x-0 top-[11svh] px-5 text-[29vw] leading-[0.86] tracking-[-0.045em] sm:px-10 lg:top-[21svh] lg:flex lg:justify-between lg:pl-[3.4vw] lg:pr-[5vw] lg:text-[min(12.2vw,34svh)] lg:leading-none"
        >
          <motion.span className="block" style={{ x: left }}>
            <span className="rise" style={wait(0)}>
              <span>Rahimi</span>
            </span>
          </motion.span>
          <motion.span className="block text-right lg:text-left" style={{ x: right }}>
            <span className="rise" style={wait(0.12)}>
              <span>Rahim</span>
            </span>
          </motion.span>
        </motion.h1>

        <motion.div style={{ scale, transformOrigin: "50% 100%" }} className="pointer-events-none absolute inset-0">
          <motion.div style={{ x: manX, y: manY }} className="absolute inset-0">
            <div className="stand absolute inset-x-0 bottom-[17svh] mx-auto aspect-[1264/1498] w-[min(96vw,calc((72svh-44vw)*0.844))] max-lg:[mask-image:linear-gradient(#000_62%,transparent)] lg:bottom-[-2%] lg:w-[min(78svh,45vw)]">
              <Pic
                src="/images/profile/aiman-rahimi.webp"
                alt="Portrait of Aiman Rahimi"
                sizes="(min-width: 1024px) 50vw, 96vw"
                className="object-contain object-bottom"
                priority
              />
            </div>
          </motion.div>
        </motion.div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-[#1d040a] via-[#1d040a]/55 to-transparent lg:h-[34%]" />

        <motion.div
          style={{ opacity: text }}
          className="absolute inset-x-0 bottom-0 flex flex-col gap-6 px-5 pb-8 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-[3.8vw] lg:pb-12"
        >
          <p className="appear max-w-[25rem] text-[17px] leading-relaxed lg:text-lg" style={wait(0.7)}>
            Full stack developer in Kuala Lumpur. Final-year Software Engineering student at UniKL MIIT, available for
            full-time work from February 2027.
          </p>
          <div className="appear flex flex-wrap items-center gap-x-8 gap-y-2 max-lg:pr-16" style={wait(0.9)}>
            <a
              href="/AimanRahimi_Resume.pdf"
              download
              className="fill bg-silk text-ink hover:text-silk [--fill:#8c2034]"
            >
              Download resume
            </a>
            <a href="#contact" className="link lg:mr-16">
              Get in touch
            </a>
          </div>
        </motion.div>

        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-[#140206]" />
      </div>
    </section>
  );
}
