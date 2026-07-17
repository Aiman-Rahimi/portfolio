"use client";

import { motion } from "framer-motion";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5, delay },
});

export default function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 lg:py-32"
      style={{ background: "var(--paper-warm)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* LABEL */}
        <motion.p {...fade()} className="section-label mb-10">
          01 — About
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* LEFT SIDE */}
          <motion.div {...fade(0.1)}>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-8"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Crafting software with <br className="hidden sm:block" />
              <span className="italic">precision & purpose.</span>
            </h2>

            <div className="ruled-line mb-8" />

            <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
              {[
                { label: "University", value: "UniKL MIIT" },
                { label: "Programme", value: "MARA IESP" },
                { label: "Field", value: "Software Engineering" },
                { label: "Status", value: "Final Year" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="section-label mb-1">{label}</p>
                  <p className="text-gray-800 font-medium text-sm">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div {...fade(0.2)} className="space-y-5">

            {/* SHORT PROFESSIONAL BIO */}
            <p className="text-gray-600 leading-loose text-[15px]">
              I am a final-year Software Engineering undergraduate at UniKL MIIT under the MARA IPMA Excellent Student Programme (IESP). I specialize in full-stack development, API integration, real-time systems, and AI-based applications.
            </p>

            <p className="text-gray-600 leading-loose text-[15px]">
              I have industry experience in both government and corporate environments, contributing to system development, HR digitalisation, and large-scale IT infrastructure projects.
            </p>

            <p className="text-gray-600 leading-loose text-[15px]">
              I am currently seeking a software engineering internship opportunity to apply my technical skills in a real-world development environment and gain further industry exposure.
            </p>

            {/* SKILLS */}
            <div className="pt-4">
              <div className="ruled-line mb-6" />

              <div className="flex flex-wrap gap-2">
                {[
                  "Full Stack Development",
                  "Mobile Development",
                  "REST API Integration",
                  "AI / ML Applications",
                  "Real-time Systems",
                  "Database Design",
                ].map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* EDUCATION */}
            <div className="pt-2">
              <div className="ruled-line mb-6" />

              <h3 className="text-lg font-semibold mb-6">
                Education
              </h3>

              <div className="space-y-6">

                {/* UniKL */}
                <div className="flex gap-4">
                  <img
                    src="/images/education/unikl.png"
                    alt="UniKL"
                    className="w-10 h-10 object-contain flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">
                      October 2024 – Present
                    </p>
                    <p className="font-medium text-gray-900">
                      University of Kuala Lumpur (UniKL MIIT)
                    </p>
                    <p className="text-gray-600 text-sm">
                      Bachelor of Information Technology (Hons.) in Software Engineering
                    </p>
                    <p className="text-ink-soft text-sm font-medium">
                      Current CGPA: 3.65
                    </p>
                    <p className="text-amber-600 text-sm">
                      Dean's List (Semester 1, 2, 3 & 5)
                    </p>
                  </div>
                </div>

                {/* KPM */}
                <div className="flex gap-4">
                  <img
                    src="/images/education/kpm.png"
                    alt="KPM"
                    className="w-10 h-10 object-contain flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">
                      November 2021 – March 2024
                    </p>
                    <p className="font-medium text-gray-900">
                      Kolej Profesional MARA Beranang, Selangor
                    </p>
                    <p className="text-gray-600 text-sm">
                      Diploma in Computer Science
                    </p>
                    <p className="text-ink-soft text-sm font-medium">
                      CGPA: 3.66
                    </p>
                    <p className="text-amber-600 text-sm">
                      Dean's List (Semester 3, 4, 5, 6)
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
