"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, ArrowRight, MapPin } from "lucide-react";

const roles = [
  "Full Stack Developer",
  "React Native Engineer",
  "AI App Builder",
  "Software Engineering Student",
];

const marqueeItems = [
  { name: "React",         icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "TypeScript",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Node.js",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "React Native",  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "PostgreSQL",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "Firebase",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
  { name: "Python",        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "PHP",           icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
  { name: "MongoDB",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "React",         icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "TypeScript",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Node.js",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "React Native",  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "PostgreSQL",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "Firebase",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
  { name: "Python",        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "PHP",           icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
  { name: "MongoDB",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let t: NodeJS.Timeout;
    if (!deleting && displayed.length < current.length) {
      t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 70);
    } else if (!deleting && displayed.length === current.length) {
      t = setTimeout(() => setDeleting(true), 2400);
    } else if (deleting && displayed.length > 0) {
      t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(t);
  }, [displayed, deleting, roleIdx]);

  return (
    <section id="home" className="min-h-screen flex flex-col" style={{ background: "var(--paper)" }}>
      <div className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-20 w-full">
        <div className="grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-start">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-8 sm:mb-10"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="section-label">Available for opportunities</span>
            </motion.div>
            {/* Mobile Photo */}
            <div className="flex lg:hidden justify-center mb-8">
              <img
                src="/images/profile/ProfilePic.jpg"
                alt="Aiman Rahimi"
                className="w-40 h-48 object-cover rounded-sm border"
              />
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-2 break-words"
              style={{ fontFamily: "Playfair Display, serif", color: "var(--ink)", lineHeight: 1.05 }}
            >
              Aiman Rahimi
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold italic mb-8 sm:mb-10 break-words"
              style={{ fontFamily: "Playfair Display, serif", color: "var(--ink)", lineHeight: 1.05 }}
            >
              Rahim<span style={{ color: "var(--ink-ghost)" }}>.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="h-px w-8 sm:w-12 bg-gray-900 flex-shrink-0" />
              <span className="text-base sm:text-lg text-gray-600 min-w-0 sm:min-w-[260px]" style={{ fontFamily: "Epilogue, sans-serif" }}>
                {displayed}<span className="cursor text-gray-900">|</span>
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-gray-500 max-w-lg leading-relaxed mb-8 sm:mb-10 text-sm sm:text-[15px]"
            >
              Building scalable apps, AI-powered solutions & real-world systems. Final-year Software Engineering student at{" "}
              <span className="text-gray-800 font-medium">UniKL MIIT</span> under MARA IESP.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mb-10 sm:mb-12"
            >
              <a href="/Resume Mohamad Aiman Rahimi bin Rahim.pdf" className="btn-primary" download>
                <Download size={15} />
                Download Resume
                <span className="text-xs opacity-70 ml-2">(PDF)</span>
              </a>
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-outline"
              >
                Contact Me
                <ArrowRight size={15} />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-2 text-gray-400 text-sm"
            >
              <MapPin size={14} />
              <span>Kuala Lumpur, Malaysia</span>
            </motion.div>
          </div>
          {/* Right side — profile photo + stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="hidden lg:flex flex-col items-end gap-8 pt-8"
          >
            {/* Profile photo */}
            <div className="relative" style={{ marginBottom: "12px" }}>
              {/* Decorative offset frame */}
              <div
                className="absolute translate-x-3 translate-y-3"
                style={{
                  inset: 0,
                  border: "1px solid var(--paper-border)",
                  borderRadius: "2px",
                  zIndex: 0,
                }}
              />
              <div
                className="relative overflow-hidden"
                style={{
                  width: "280px",
                  height: "340px",
                  borderRadius: "2px",
                  border: "1px solid var(--paper-border)",
                  boxShadow: "var(--shadow-soft)",
                  zIndex: 1,
                  background: "var(--paper-warm)",
                }}
              >
                {/* Replace /profile.jpg with your actual image path in /public */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/profile/ProfilePic.jpg"
                  alt="Aiman Rahimi"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const img = e.currentTarget as HTMLImageElement;
                    img.style.display = "none";
                    const parent = img.parentElement!;
                    if (!parent.querySelector(".photo-fallback")) {
                      const fb = document.createElement("div");
                      fb.className = "photo-fallback";
                      fb.style.cssText =
                        "width:100%;height:100%;display:flex;align-items:center;justify-content:center;" +
                        "font-family:'Playfair Display',serif;font-size:3rem;font-weight:700;" +
                        "color:var(--ink-ghost);letter-spacing:-2px;";
                      fb.textContent = "MA";
                      parent.appendChild(fb);
                    }
                  }}
                />
              </div>
              {/* Name tag */}
              <div
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 bg-white border border-gray-200 text-[10px] text-gray-400 tracking-widest uppercase"
                style={{ fontFamily: "Epilogue, sans-serif", zIndex: 2 }}
              >
                Aiman Rahimi
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Marquee strip with tech icons */}
      <div className="border-t border-b border-gray-200 py-3 bg-gray-50 marquee-wrap">
        <div className="marquee-track">
          {marqueeItems.map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-2.5 px-5 text-[11px] text-gray-400 tracking-widest uppercase whitespace-nowrap"
              style={{ fontFamily: "Epilogue, sans-serif" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.icon}
                alt={item.name}
                width={15}
                height={15}
                style={{ opacity: 0.45, flexShrink: 0 }}
              />
              {item.name}
              <span className="text-gray-300 ml-1.5">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
