"use client";
import { motion } from "framer-motion";
import { Count, fade, Heading, Inked } from "./Motion";

const education = [
  {
    period: "October 2024 – Present",
    school: "Universiti Kuala Lumpur (UniKL MIIT)",
    course: "Bachelor of Software Engineering with Honours",
    cgpa: 3.66,
    deans: "Dean's List in 5 of 6 semesters",
  },
  {
    period: "November 2021 – March 2024",
    school: "Kolej Profesional MARA Beranang, Selangor",
    course: "Diploma in Computer Science",
    cgpa: 3.66,
    deans: "Dean's List in 4 of 6 semesters",
  },
];

export default function About() {
  return (
    <section id="about" data-tone="paper" className="section relative z-10 -mt-[100svh] bg-paper">
      <div className="wrap">
        <Inked
          text="I specialise in full-stack development, API integration, real-time systems and AI-based applications, with industry experience in both government and corporate environments."
          className="max-w-[78rem] font-serif text-[clamp(2rem,4.7vw,4.9rem)] leading-[1.16] tracking-[-0.022em]"
        />
        <motion.div
          {...fade()}
          className="mt-14 grid gap-6 text-lg text-soft sm:grid-cols-2 sm:gap-12 lg:ml-auto lg:mt-24 lg:max-w-[60rem]"
        >
          <p>
            I am a final-year Software Engineering undergraduate at UniKL MIIT under the MARA IPMA Excellent Student
            Programme (IESP). My work so far covers system development, HR digitalisation and large-scale IT
            infrastructure.
          </p>
          <p>
            I am now a Full Stack Developer intern at Multimax, building a permit system for a Malaysian ministry, and I
            am available for full-time work from February 2027.
          </p>
        </motion.div>

        <div className="mt-28 lg:mt-44">
          <Heading>Education</Heading>
          <div className="mt-12 grid gap-x-16 gap-y-16 lg:mt-20 lg:grid-cols-2">
            {education.map((e, i) => (
              <motion.div key={e.school} {...fade(i * 0.12)}>
                <p className="font-serif text-[clamp(6rem,14vw,13.5rem)] leading-[0.9] tracking-[-0.05em] text-wine">
                  <Count to={e.cgpa} decimals={2} />
                </p>
                <p className="mt-4 text-muted">CGPA, {e.deans}</p>
                <h3 className="mt-8 text-3xl sm:text-[2.5rem]">{e.course}</h3>
                <p className="mt-4 text-lg text-soft">{e.school}</p>
                <p className="text-muted">{e.period}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
