"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform, MotionValue } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1] as const;

export const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 1.1, delay, ease },
});

/** Words that rise one after another from behind their own baseline. */
export function Words({ text, delay = 0, step = 0.07 }: { text: string; delay?: number; step?: number }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((w, i) => (
          <span key={i}>
            <span className="-mx-[0.06em] -mb-[0.22em] -mt-[0.06em] inline-block overflow-hidden px-[0.06em] pb-[0.22em] pt-[0.06em] align-bottom">
              <motion.span
                className="inline-block"
                variants={{ down: { y: "125%", rotate: 4 }, up: { y: 0, rotate: 0 } }}
                transition={{ duration: 1.25, ease, delay: delay + i * step }}
              >
                {w}
              </motion.span>
            </span>{" "}
          </span>
        ))}
      </span>
    </>
  );
}

export function Heading({ children, className = "" }: { children: string; className?: string }) {
  return (
    <motion.h2
      className={`heading ${className}`}
      initial="down"
      whileInView="up"
      viewport={{ once: true, amount: 0.35 }}
    >
      <Words text={children} />
    </motion.h2>
  );
}

function Word({ p, from, to, children }: { p: MotionValue<number>; from: number; to: number; children: string }) {
  const opacity = useTransform(p, [from, to], [0.14, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}
/** A statement that inks itself in, word by word, at the reader's pace. */
export function Inked({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "end 0.5"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <Word key={i} p={scrollYProgress} from={i / words.length} to={Math.min(1, (i + 2) / words.length)}>
            {w}
          </Word>
        ))}
      </span>
    </p>
  );
}

/** A figure that counts up the first time it is seen. */
export function Count({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "-60px" });
  const still = useReducedMotion();
  useEffect(() => {
    if (!seen || still || !ref.current) return;
    const el = ref.current;
    const run = animate(0, to, { duration: 1.8, ease, onUpdate: (v) => (el.textContent = v.toFixed(decimals)) });
    return () => run.stop();
  }, [seen, still, to, decimals]);
  return <span ref={ref}>{to.toFixed(decimals)}</span>;
}

/** Fills its (relative, sized) parent with a resized copy of the photo. */
export function Pic({
  src,
  alt = "",
  sizes,
  className = "object-cover",
  priority,
}: {
  src: string;
  alt?: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return <Image src={src} alt={alt} fill sizes={sizes} className={className} priority={priority} draggable={false} />;
}
