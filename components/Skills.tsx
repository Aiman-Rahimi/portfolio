"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { experiences, projects } from "@/lib/content";
import { Heading, ease } from "./Motion";

const groups = [
  { label: "Languages", skills: ["TypeScript", "JavaScript", "Python", "PHP", "Java", "C#"] },
  { label: "Frontend and mobile", skills: ["React", "Next.js", "React Native", "Tailwind CSS", "HTML", "CSS"] },
  { label: "Backend and data", skills: ["Laravel", "Node.js", "Express", "Django", "PostgreSQL", "MySQL", "MongoDB"] },
  {
    label: "Tools and automation",
    skills: ["Git", "GitHub", "Docker", "Postman", "Power Apps", "Power Automate", "UiPath RPA"],
  },
  {
    label: "Also familiar with",
    skills: ["Cloudinary", "Google Maps API", "Prisma ORM", "R", "Vercel", "Supabase", "GraphQL", "Socket.io"],
  },
];
const all = groups.flatMap((g, n) => g.skills.map((name) => ({ name, n })));

const alias: Record<string, string> = { "Prisma ORM": "Prisma", "UiPath RPA": "UiPath" };
/** Where a skill was really used, read from the jobs and projects themselves. */
const usedIn = (skill: string) => {
  const t = alias[skill] ?? skill;
  return [
    ...experiences.filter((e) => e.tech.includes(t)).map((e) => e.company),
    ...projects.filter((p) => p.tech.includes(t)).map((p) => p.title),
  ];
};

export default function Skills() {
  const [group, setGroup] = useState<number | null>(null);
  const [skill, setSkill] = useState<string | null>(null);
  const places = skill ? usedIn(skill) : [];

  return (
    <section id="skills" data-tone="claret" className="section relative z-10 overflow-hidden bg-claret text-silk">
      <div className="wrap">
        <Heading>Skills</Heading>

        <div className="mt-10 flex flex-wrap gap-x-8 lg:mt-16" onPointerLeave={() => setGroup(null)}>
          {groups.map((g, n) => (
            <button
              key={g.label}
              aria-pressed={group === n}
              onPointerEnter={(e) => e.pointerType === "mouse" && setGroup(n)}
              onClick={(e) => setGroup(group === n && e.detail === 0 ? null : n)}
              className={`min-h-11 transition-opacity duration-500 ${group === null || group === n ? "" : "opacity-50"}`}
            >
              {g.label}
            </button>
          ))}
        </div>

        <motion.ul
          className="mt-8 flex flex-wrap gap-x-[0.55em] font-serif text-[clamp(2rem,4.9vw,5.1rem)] leading-[1.26] tracking-[-0.025em] lg:mt-10"
          initial="down"
          whileInView="up"
          viewport={{ once: true, amount: 0.15 }}
          onPointerLeave={() => setSkill(null)}
        >
          {all.map(({ name, n }, i) => {
            const lit = skill ? skill === name : group === null || group === n;
            return (
              <li key={name} className="overflow-hidden">
                <motion.button
                  variants={{ down: { y: "110%" }, up: { y: 0 } }}
                  transition={{ duration: 1.1, ease, delay: i * 0.022 }}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setSkill(name)}
                  onFocus={() => setSkill(name)}
                  onBlur={() => setSkill(null)}
                  onClick={() => setSkill(name)}
                  className="block"
                >
                  <span className={`block transition-opacity duration-500 ${lit ? "" : "opacity-[0.16]"}`}>
                    {name === "C#" ? (
                      <>
                        C<span className="font-sans text-[0.8em] leading-none">#</span>
                      </>
                    ) : (
                      name
                    )}
                  </span>
                </motion.button>
              </li>
            );
          })}
        </motion.ul>

        <p className="mt-10 min-h-[3.5rem] text-lg lg:mt-14" aria-live="polite">
          {skill && places.length > 0 ? `${skill}: used in ${places.join(", ")}` : null}
        </p>
      </div>
    </section>
  );
}
