"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { lock, scroller } from "@/lib/scroll";
import { ease } from "./Motion";

const links = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Life", id: "life" },
  { label: "Skills", id: "skills" },
  { label: "Recognition", id: "recognition" },
  { label: "Contact", id: "contact" },
];

const tones: Record<string, string> = {
  silk: "text-silk",
  "stage-dark": "text-silk",
  "stage-light": "text-ink",
  paper: "bg-paper text-ink",
  claret: "bg-claret text-silk",
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState("silk");
  const [active, setActive] = useState("");
  const [hidden, setHidden] = useState(false);

  // The bar takes the colour of whatever is behind it, and steps aside while reading down
  useEffect(() => {
    const all = Array.from(document.querySelectorAll<HTMLElement>("section[data-tone]"));
    let y = window.scrollY;
    const fn = () => {
      const under = all.filter((s) => s.getBoundingClientRect().top <= 40).pop() ?? all[0];
      setTone(under.dataset.tone!);
      const mid = all.filter((s) => s.getBoundingClientRect().top <= innerHeight / 2).pop() ?? all[0];
      setActive(mid.dataset.nav ?? mid.id);
      const now = window.scrollY;
      const pinned = under.dataset.tone!.startsWith("stage");
      if (now < 80 || pinned || now < y - 3) setHidden(false);
      else if (now > y + 3) setHidden(true);
      y = now;
    };
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    const mo = new MutationObserver(fn);
    all.forEach((s) => mo.observe(s, { attributeFilter: ["data-tone"] }));
    return () => {
      window.removeEventListener("scroll", fn);
      mo.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    lock(true);
    document.addEventListener("keydown", key);
    return () => {
      lock(false);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  const go = (id: string) => {
    lock(false);
    setOpen(false);
    const el = document.getElementById(id)!;
    requestAnimationFrame(() => {
      if (scroller.lenis) scroller.lenis.scrollTo(el, { duration: 1.6, force: true });
      else el.scrollIntoView();
    });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[color,background-color,transform] duration-700 ease-[var(--ease)] focus-within:translate-y-0 ${
        open ? "bg-claret text-silk" : tones[tone]
      } ${hidden && !open ? "-translate-y-full" : ""}`}
    >
      <div className="flex h-16 items-center justify-between px-5 sm:h-20 sm:px-10 lg:px-[3.7vw]">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            go("home");
          }}
          aria-label="Rahimi Rahim, back to top"
          className="group flex min-h-11 items-center font-serif text-[1.75rem] leading-none tracking-[-0.03em]"
        >
          <span className="transition-transform duration-500 ease-[var(--ease)] group-hover:-translate-x-1">Я</span>
          <span className="transition-transform duration-500 ease-[var(--ease)] group-hover:translate-x-1">R</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault();
                go(l.id);
              }}
              aria-current={active === l.id ? "true" : undefined}
              className="relative flex min-h-11 items-center text-[15px]"
            >
              {l.label}
              {active === l.id && (
                <motion.span
                  layoutId="nav-line"
                  className="absolute inset-x-0 bottom-2 h-px bg-current"
                  transition={{ duration: 0.7, ease }}
                />
              )}
            </a>
          ))}
        </nav>

        <button onClick={() => setOpen(!open)} className="flex min-h-11 items-center lg:hidden" aria-expanded={open}>
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            data-lenis-prevent
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-claret px-5 pt-4 sm:h-[calc(100dvh-5rem)] sm:px-10 lg:hidden"
          >
            {links.map((l, i) => (
              <motion.a
                key={l.id}
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.id);
                }}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease, delay: 0.12 + i * 0.05 }}
                className="block py-2 font-serif text-[2.9rem] leading-tight tracking-[-0.03em]"
              >
                {l.label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
