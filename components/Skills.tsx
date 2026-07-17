"use client";

import { motion } from "framer-motion";
import { useState } from "react";

/* =========================
   ANIMATION
========================= */
const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, delay },
});

/* =========================
   ICON MAP
========================= */
const iconMap = {
  TypeScript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  JavaScript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  Python: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  PHP: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  Java: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",

  "React / Next.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "React Native": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "Tailwind CSS": "https://images.seeklogo.com/logo-png/35/1/tailwind-css-logo-png_seeklogo-354675.png",
  "HTML / CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",

  "Node.js / Express": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  "Django / Flask": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
  PostgreSQL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  MySQL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  MongoDB: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",

  "Git / GitHub": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  Postman: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",

  PowerApps:
    "https://assets.browserlondon.com/wp-content/uploads/2022/04/Power-Apps-Logo-2022.png",
  "Power Automate":
    "https://eaglepoint.com/wp-content/uploads/2024/08/ms_power_automate_logo.png",
  "UiPath RPA":
    "https://1000logos.net/wp-content/uploads/2024/08/UiPath-Emblem-2048x1152.png",
} as const;

type SkillName = keyof typeof iconMap;

/* =========================
   DATA
========================= */
const categories = [
  {
    label: "Programming Languages",
    type: "programming",
    skills: ["TypeScript", "JavaScript", "Python", "PHP", "Java"],
  },
  {
    label: "Frontend & Mobile",
    type: "frontend",
    skills: ["React / Next.js", "React Native", "Tailwind CSS", "HTML / CSS"],
  },
  {
    label: "Backend & Database",
    type: "backend",
    skills: ["Node.js / Express", "Django / Flask", "PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    label: "Tools & Automation",
    type: "tools",
    skills: ["Git / GitHub", "Postman", "PowerApps", "Power Automate", "UiPath RPA"],
  },
];

/* =========================
   SAFE ICON GETTER
========================= */
const getIcon = (name: string) =>
  iconMap[name as SkillName] ||
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/devicon/devicon-original.svg";

/* =========================
   COMPONENT
========================= */
export default function Skills() {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all"
      ? categories
      : categories.filter((c) => c.type === active);

  return (
    <section id="skills" className="py-20 sm:py-24 lg:py-32 bg-[var(--paper)]" style={{ background: "var(--paper-warm)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.p {...fade()} className="section-label mb-10">05 — Skills</motion.p>

        {/* TITLE */}
        <motion.h2
          {...fade(0.1)}
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-10 sm:mb-16"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          My technical<br />
          <span className="italic">toolkit.</span>
        </motion.h2>

        {/* SKILLS GRID */}
        <div className="grid lg:grid-cols-2 gap-10">
          {filtered.map((cat, ci) => (
            <motion.div key={cat.label} {...fade(0.1 * ci)}>
              <h3 className="text-sm font-semibold mb-5 border-b pb-2">
                {cat.label}
              </h3>

              <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-3 gap-3">
                {cat.skills.map((skill) => (
                  <motion.div
                    key={skill}
                    whileHover={{
                      scale: 1.08,
                      rotateX: 6,
                      rotateY: -6,
                      boxShadow: "0px 12px 30px rgba(0,0,0,0.12)",
                    }}
                    className="flex items-center gap-2 px-3 py-2 bg-white border rounded-md transition min-h-11"
                  >
                    <img
                      src={getIcon(skill)}
                      alt={skill}
                      className="w-5 h-5 object-contain"
                    />
                    <span className="text-xs text-gray-700 break-words">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* MARQUEE */}
        <motion.div {...fade(0.25)} className="mt-16 pt-10 border-t border-gray-200">
          <p className="section-label mb-6">Technologies at a glance</p>

          <div
            className="marquee-wrap rounded-sm py-3"
            style={{
              background: "var(--paper-warm)",
              border: "1px solid var(--paper-border)",
            }}
          >
            <div className="marquee-track" style={{ animationDuration: "28s" }}>
              {Object.keys(iconMap).map((tech) => (
                <span
                  key={tech}
                  className="flex flex-col items-center gap-1.5 px-5 whitespace-nowrap"
                >
                  <img
                    src={iconMap[tech as SkillName]}
                    alt={tech}
                    width={24}
                    height={24}
                    style={{ opacity: 0.7 }}
                  />
                  <span className="text-[9px] text-gray-400 uppercase tracking-widest">
                    {tech}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* BADGES */}
        <motion.div {...fade(0.3)} className="mt-10">
          <p className="section-label mb-5">Also familiar with</p>

          <div className="flex flex-wrap gap-2">
            {[
              "Cloudinary",
              "Google Maps API",
              "Prisma ORM",
              "XAMPP",
              "Vercel",
              "Supabase",
              "GraphQL",
              "Socket.io",
            ].map((s) => (
              <span key={s} className="tag">
                {s}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
