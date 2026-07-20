"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, delay },
});

type ItemType = "award" | "cert";

interface RecognitionItem {
  num: string;
  title: string;
  org: string;
  description: string;
  year: string;
  type: ItemType;
  issuer?: string; // for certs: e.g. "Google", "AWS"
}

const items: RecognitionItem[] = [
  {
    num: "I",
    title: "Dean's List",
    org: "University Kuala Lumpur (UniKL MIIT)",
    description:
      "Achieved Dean's List recognition for 4 semesters for academic excellence during the Bachelor's degree programme.",
    year: "2024 – Present",
    type: "award",
  },
  {
    num: "II",
    title: "Dean's List",
    org: "Kolej Profesional MARA Beranang",
    description:
      "Achieved Dean's List recognition for 5 semesters for academic excellence during the Diploma in Computer Science programme.",
    year: "2022 – 2024",
    type: "award",
  },
  {
    num: "III",
    title: "College Outstanding Performance Award",
    org: "Kolej Profesional MARA Beranang",
    description:
      "Recognised for outstanding overall performance combining academic achievement and contribution during the diploma programme.",
    year: "2024",
    type: "award",
  },
  {
    num: "IV",
    title: "Silver Award",
    org: "Innovation, Invention & Entrepreneurship Carnival 2023",
    description:
      "Won Silver for CuriDosa – Smart Vault Security System, a technically impressive and creatively designed project.",
    year: "2023",
    type: "award",
  },
  // ── Certificates ──────────────────────────────────────────
  {
    num: "I",
    title: "RCNA – Wireless Local Area Network",
    org: "Ruijie Certified Network Associate",
    issuer: "Ruijie Networks",
    description:
      "Certified in wireless local area network fundamentals and configuration as part of the Ruijie Certified Network Associate track.",
    year: "2024",
    type: "cert",
  },
  {
    num: "II",
    title: "Google Project Management Professional Certificate",
    org: "Coursera",
    issuer: "Google",
    description:
      "Covers core project management skills including project planning, execution, agile methodologies, and stakeholder communication.",
    year: "2024",
    type: "cert",
  },
  {
    num: "III",
    title: "Python Certificate",
    org: "HackerRank",
    issuer: "HackerRank",
    description:
      "Validated proficiency in Python programming fundamentals, data structures, and problem solving.",
    year: "2024",
    type: "cert",
  },
  // ─────────────────────────────────────────────────────────────────────────
];

type Tab = "all" | "award" | "cert";

const tabs: { id: Tab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "award", label: "Awards & Achievements" },
  { id: "cert", label: "Certificates" },
];

// Re-number items per filtered list
function renumber(filtered: RecognitionItem[]): RecognitionItem[] {
  const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  return filtered.map((item, i) => ({ ...item, num: roman[i] ?? String(i + 1) }));
}

export default function Achievements() {
  const [activeTab, setActiveTab] = useState<Tab>("all");

  const filtered = renumber(
    activeTab === "all" ? items : items.filter((i) => i.type === activeTab)
  );

  return (
    <section id="achievements" className="py-20 sm:py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.p {...fade()} className="section-label mb-10">
          06 — Recognition
        </motion.p>

        <motion.h2
          {...fade(0.1)}
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-10 sm:mb-12"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Awards &<br />
          <span className="italic">achievements.</span>
        </motion.h2>

        {/* Tab filter */}
        <motion.div
          {...fade(0.15)}
          className="flex flex-wrap gap-1 mb-10 sm:mb-16 border border-gray-200 rounded-lg sm:rounded-full w-full sm:w-fit p-1"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                relative flex-1 sm:flex-none px-3 sm:px-5 py-2.5 text-xs sm:text-sm font-medium rounded-md sm:rounded-full transition-all duration-300 min-h-11
                ${
                  activeTab === tab.id
                    ? "text-white"
                    : "text-gray-400 hover:text-gray-600"
                }
              `}
            >
              {activeTab === tab.id && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 rounded-md sm:rounded-full bg-gray-900"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Items list */}
        <div className="space-y-0">
          <AnimatePresence mode="popLayout">
            {filtered.map((a, i) => (
              <motion.div
                key={`${a.type}-${a.title}`}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="grid md:grid-cols-[64px_1fr_auto] lg:grid-cols-[80px_1fr_200px] gap-4 md:gap-8 items-start py-8 sm:py-10 border-t border-gray-200 group"
              >
                {/* Roman numeral */}
                <span
                  className="text-3xl sm:text-4xl font-bold text-gray-200 group-hover:text-gray-300 transition-colors"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  {a.num}
                </span>

                {/* Content */}
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-1">
                    <h3
                      className="text-lg sm:text-xl font-bold"
                      style={{ fontFamily: "Playfair Display, serif" }}
                    >
                      {a.title}
                    </h3>

                    {/* Type badge */}
                    {a.type === "cert" ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full border border-gray-300 text-gray-400">
                        {/* certificate icon — inline svg */}
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="12" cy="8" r="6" />
                          <path d="M9 21l3-3 3 3" />
                          <path d="M9 15l-2 6" />
                          <path d="M15 15l2 6" />
                        </svg>
                        Cert
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full border border-gray-200 text-gray-300">
                        {/* trophy icon */}
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                          <path d="M4 22h16" />
                          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                        </svg>
                        Award
                      </span>
                    )}
                  </div>

                  <p className="text-gray-400 text-sm mb-1 font-medium">{a.org}</p>

                  {/* Issuer chip — only for certs */}
                  {a.type === "cert" && a.issuer && (
                    <p className="text-gray-300 text-xs mb-4 font-medium tracking-wide">
                      Issued by {a.issuer}
                    </p>
                  )}
                  {a.type === "award" && <div className="mb-4" />}

                  <p className="text-gray-500 text-[14px] leading-relaxed max-w-xl">
                    {a.description}
                  </p>
                </div>

                {/* Year */}
                <div className="md:text-right">
                  <span className="section-label">{a.year}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <div className="ruled-line" />
        </div>
      </div>
    </section>
  );
}