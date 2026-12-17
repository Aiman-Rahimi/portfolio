"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { experiences, Job } from "@/lib/content";
import { Photo } from "@/lib/photos";
import Lightbox from "./Lightbox";
import { ease, fade, Heading, Pic, Words } from "./Motion";
import Silk from "./Silk";

/** The government system has no photographs to show, so its own figures take the panel. */
const figures = [
  ["12", "modules specified"],
  ["23", "ministry officers"],
  ["170+", "automated tests"],
];

function Panel({ job, on, open }: { job: Job; on: boolean; open: (i: number) => void }) {
  const [at, setAt] = useState(0);
  const still = useReducedMotion();
  const shots: Photo[] = job.cover ? [job.cover, ...job.photos.slice(0, 6)] : [];
  const n = shots.length || figures.length;

  useEffect(() => {
    if (!on || still) return;
    const t = setInterval(() => setAt((i) => (i + 1) % n), 3600);
    return () => clearInterval(t);
  }, [on, still, n]);

  if (!shots.length) {
    return (
      <div className="absolute inset-0 overflow-hidden bg-claret text-silk">
        {on && <Silk />}
        <AnimatePresence initial={false}>
          <motion.div
            key={at}
            className="absolute inset-0 flex flex-col justify-end overflow-hidden p-8 sm:p-12"
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -70, transition: { duration: 0.4, ease: "easeIn" } }}
            transition={{ duration: 1.1, ease, delay: 0.3 }}
          >
            <p className="font-serif text-[clamp(7rem,17vw,17rem)] leading-[0.85] tracking-[-0.05em]">
              {figures[at][0]}
            </p>
            <p className="mt-5 text-lg">{figures[at][1]}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }
  return (
    <button
      data-cursor="Open"
      onClick={() => open(Math.max(0, at - 1))}
      aria-label={`Open photos from ${job.company}`}
      className="absolute inset-0 overflow-hidden bg-claret"
    >
      <AnimatePresence initial={false}>
        <motion.span
          key={at}
          className="absolute inset-0 overflow-hidden"
          initial={{ clipPath: "inset(0% 0% 0% 100%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ opacity: 0.999 }}
          transition={{ duration: 1.3, ease }}
        >
          <span className={`absolute inset-0 ${on ? "breathe" : ""}`}>
            <Pic src={shots[at].src} sizes="(min-width: 1024px) 46vw, 100vw" />
          </span>
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export default function Experience() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [index, setIndex] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const jobs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(jobs.current.indexOf(e.target as HTMLElement))),
      { rootMargin: "-52% 0px -47% 0px" },
    );
    jobs.current.forEach((j) => j && io.observe(j));
    return () => io.disconnect();
  }, []);

  const opener = (job: Job) => (i: number) => {
    setPhotos(job.photos);
    setIndex(i);
  };

  return (
    <section id="experience" data-tone="paper" className="relative z-10 bg-paper">
      <div className="wrap pb-14 pt-4 lg:pb-24">
        <Heading>Experience</Heading>
      </div>

      <div className="lg:grid lg:grid-cols-[46%_1fr]">
        <div className="hidden lg:block">
          <div className="sticky top-0 h-[100svh] overflow-hidden bg-claret">
            {experiences.map((job, i) => (
              <motion.div
                key={job.company}
                className="absolute inset-0"
                style={{ zIndex: i }}
                initial={false}
                animate={{ clipPath: active >= i ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
                transition={{ duration: 1.2, ease }}
                aria-hidden={active !== i}
              >
                <motion.div
                  className="absolute inset-0"
                  initial={false}
                  animate={{ y: active > i ? "-14%" : "0%" }}
                  transition={{ duration: 1.2, ease }}
                >
                  <Panel job={job} on={active === i} open={opener(job)} />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          {experiences.map((job, i) => (
            <article
              key={job.company}
              ref={(el) => {
                jobs.current[i] = el;
              }}
              className="flex flex-col justify-center pb-24 lg:min-h-[115svh] lg:px-[5.5vw] lg:py-28"
            >
              <div className="relative mb-10 aspect-[5/4] overflow-hidden lg:hidden">
                <Panel job={job} on={active === i} open={opener(job)} />
              </div>
              <div className="px-5 sm:px-10 lg:px-0">
                <motion.p {...fade()} className="text-muted">
                  {job.period}
                </motion.p>
                <motion.h3
                  className="mt-3 text-[clamp(2.5rem,4.3vw,4.4rem)]"
                  initial="down"
                  whileInView="up"
                  viewport={{ once: true, amount: 0.4 }}
                >
                  <Words text={job.company} />
                </motion.h3>
                <motion.p {...fade(0.1)} className="mt-4 text-lg">
                  {job.role}, {job.location}
                </motion.p>
                <motion.p {...fade()} className="mt-8 max-w-[40rem] font-serif text-2xl leading-[1.4]">
                  {job.description}
                </motion.p>
                <ul className="mt-7 max-w-[40rem] space-y-4 text-soft">
                  {job.highlights.map((h, k) => (
                    <motion.li key={h} {...fade(k * 0.06)}>
                      {h}
                    </motion.li>
                  ))}
                </ul>
                <motion.div {...fade()} className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-1">
                  <p className="w-full text-muted">{job.tech.join(", ")}</p>
                  {job.photos.length > 0 && (
                    <button className="link" onClick={() => opener(job)(0)}>
                      See all {job.photos.length} photos
                    </button>
                  )}
                  {job.pdf && (
                    <a href={job.pdf.src} target="_blank" rel="noreferrer" className="link">
                      {job.pdf.title} (PDF)
                    </a>
                  )}
                </motion.div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Lightbox photos={photos} index={index} onChange={setIndex} />
    </section>
  );
}
