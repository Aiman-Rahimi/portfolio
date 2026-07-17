"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, Building2 } from "lucide-react";
import { Download } from "lucide-react";
import Lightbox, { LightboxPhoto } from "./Lightbox";
import { Boxes } from "lucide-react";

import { SiPhp, SiMysql, SiUipath } from "react-icons/si";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, delay },
});

const techIcons: Record<string, any> = {
  PHP: SiPhp,
  MySQL: SiMysql,
  UiPath: SiUipath,
  "Power Apps": Boxes,
  "Power Automate": Boxes,
  SharePoint: Boxes,
};

type Experience = {
  period: string;
  company: string;
  role: string;
  location: string;
  description: string;
  cover: {
    src: string;
    alt: string;
    caption: string;
  };
  highlights: string[];
  tech: string[];
  photos: LightboxPhoto[];
  pdf?: {
    src: string;
    title: string;
    thumbnail?: string;
  };
};

const experiences: Experience[] = [
  {
    period: "April 2024 - September 2024",
    company: "Federal Court of Malaysia",
    role: "Assistant System Analyst",
    location: "Putrajaya",
    description:
      "Developed and implemented internal systems and supported national-level IT infrastructure projects.",

    cover: {
      src: "/images/poj.jpg",
      alt: "Federal Court of Malaysia",
      caption: "Federal Court of Malaysia",
    },

    highlights: [
      "Developed and implemented the e-Latihan Industri system using PHP and MySQL, including full-stack development (database design, backend logic, and system deployment) for internship application management across Malaysian courts.",
      "Supported rollout of Time Attendance Management System (TAMS) at Istana Kehakiman, Putrajaya, including documentation and user training (approx. 500+ staff users).",
      "Supervised 4 subcontract workers during RVT cabling installation at Kompleks Mahkamah Kuala Lumpur and Mahkamah Pengerang, ensuring quality control and compliance with technical standards.",
    ],

    tech: ["PHP", "MySQL"],

    photos: [
      { src: "/images/poj/poj1.jpg", alt: "POJ", caption: "TAMS system collaboration" },
      { src: "/images/poj/poj2.jpg", alt: "POJ", caption: "Security Training" },
      { src: "/images/poj/poj3.jpg", alt: "POJ", caption: "RCNA WLAN Training" },
      { src: "/images/poj/poj4.jpg", alt: "POJ", caption: "Live broadcast" },
      { src: "/images/poj/poj5.jpg", alt: "POJ", caption: "RVT Project KL" },
      { src: "/images/poj/poj6.jpg", alt: "POJ", caption: "Discussion session" },
      { src: "/images/poj/poj7.jpg", alt: "POJ", caption: "RVT Project Johor" },
      { src: "/images/poj/poj8.jpg", alt: "POJ", caption: "RVT Project Johor" },
      { src: "/images/poj/poj9.jpg", alt: "POJ", caption: "TAMS training" },
      { src: "/images/poj/poj10.jpg", alt: "POJ", caption: "Team bonding" },
    ],
  },

  {
    period: "December 2023 - March 2024",
    company: "Denso (MALAYSIA) Sdn Bhd",
    role: "HR Digitalization Internship",
    location: "Bandar Baru Bangi, Selangor",
    description:
      "Contributed to HR Digital Transformation using Microsoft Power Platform and automation tools.",

    cover: {
      src: "/images/denso.jpg",
      alt: "Denso Malaysia",
      caption: "Denso Malaysia Plant",
    },

    highlights: [
      "Contributed to HR Digital Transformation (DX) project by developing and supporting digital workflows using Microsoft PowerApps, Power Automate, and SharePoint Lists.",
      "Supported in automation of HR processes to improve operational efficiency and reduce manual workflow.",
      "Participated in RIPI training (Denso Asia) and supported internal staff training sessions on UiPath RPA tools, contributing to employee upskilling in automation technologies.",
      "Created PowerApps training documentation (E-Book) for employee learning and system adoption."
    ],

    tech: ["Power Apps", "Power Automate", "SharePoint", "UiPath"],

    pdf: {
      src: "/images/denso/PowerAppsManual.pdf",
      title: "PowerApps Training Manual",
      thumbnail: "/images/denso/pdf-thumb.png"
    },

    photos: [
      { src: "/images/denso/denso.jpg", alt: "Denso", caption: "Developing a custom Lucky Draw system for the Denso Annual Dinner. Leveraging the power of PowerApps for the UI and UiPath for the backend automation." },
      { src: "/images/denso/denso (1).jpg", alt: "Denso", caption: "Day 1 of my internship journey at Denso." },
      { src: "/images/denso/denso (4).jpg", alt: "Denso", caption: "A deep dive into process mapping. Analyzing the retirement letter workflow to identify automation opportunities using RPA to maximize operational efficiency." },
      { src: "/images/denso/denso (5).jpg", alt: "Denso", caption: "A proud moment in my career. My supervisor sent a letter to Kolej Profesional MARA Beranang expressing gratitude for my performance. Knowing my work made a real impact—and opened doors for future interns from my college—is incredibly rewarding." },
      { src: "/images/denso/denso (6).jpg", alt: "Denso", caption: "Gained hands-on exposure to the production floor to better understand manufacturing workflows and operational standards." },
      { src: "/images/denso/denso (7).jpg", alt: "Denso", caption: "Developed a centralized Warranty Claim Summary system using Power Apps to streamline data tracking and maintain high quality-control standards." },
      { src: "/images/denso/denso (8).jpg", alt: "Denso", caption: "Experienced the company’s vibrant workplace culture during the annual Chinese New Year celebration and traditional lion dance performance." },
      { src: "/images/denso/denso (9).jpg", alt: "Denso", caption: "Assisted in coordinating the Long Service Award ceremony, an event dedicated to honoring employees with over 30 years of commitment to Denso." },
      { src: "/images/denso/denso (10).jpg", alt: "Denso", caption: "Completed the Intermediate RPA Training (English session) conducted for Denso employees across the Asia region." },
      { src: "/images/denso/denso (11).jpg", alt: "Denso", caption: "Stock count day. Can’t take photos inside the warehouse, so here’s the fit for the day. A lot of walking ahead." },
      { src: "/images/denso/denso (12).jpg", alt: "Denso", caption: "Appointed as the official photographer for the Denso Skills Competition, documenting expertise in technical categories such as soldering, maintenance, and quality checking." },
      { src: "/images/denso/denso (13).jpg", alt: "Denso", caption: "Completed the Beginner RPA Training session, collaborating with regional colleagues to build a foundation in automated business processes." },
      { src: "/images/denso/denso (14).jpg", alt: "Denso", caption: "Managed the technical setup and hardware configuration for staff training sessions to ensure a smooth learning environment for all participants." },
    ],
  },
];

export default function Experience() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeExp, setActiveExp] = useState(0);

  const currentPhotos = experiences[activeExp]?.photos ?? [];
  const total = currentPhotos.length;

  const openPhoto = (expIdx: number, photoIdx: number) => {
    setActiveExp(expIdx);
    setLightboxIdx(photoIdx);
  };

  return (
    <section id="experience" className="py-20 sm:py-24 lg:py-32" style={{ background: "var(--paper)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <motion.p {...fade()} className="section-label mb-12">
          02 — Experience
        </motion.p>

        <div className="grid lg:grid-cols-[220px_1fr] gap-10 lg:gap-14">

          <motion.div {...fade(0.1)}>
            <h2 className="text-3xl sm:text-4xl font-semibold lg:sticky top-28 leading-tight"
              style={{ fontFamily: "Playfair Display, serif" }}>
              Where I&apos;ve<br />
              <span className="italic">worked.</span>
            </h2>
          </motion.div>

          <div className="relative">

            <div className="absolute left-0 top-2 bottom-2 w-px bg-[var(--paper-border)] hidden sm:block" />

            <div className="space-y-16">

              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.company}
                  {...fade(0.15 + i * 0.1)}
                  className="sm:pl-8 relative"
                >
                  <div className="timeline-dot absolute left-0 top-2 -translate-x-[4px] hidden sm:block" />

                  <p className="section-label mb-2">
                    {exp.period} · {exp.location}
                  </p>

                  <h3 className="text-xl font-semibold"
                    style={{ fontFamily: "Playfair Display, serif" }}>
                    {exp.company}
                  </h3>

                  <p className="text-sm text-gray-500 mb-4">
                    {exp.role}
                  </p>

                  {/* COVER */}
                  <div className="mb-6 max-w-xl overflow-hidden rounded-xl border bg-[var(--paper-warm)]"
                    style={{ borderColor: "var(--paper-border)" }}>
                    <div className="aspect-[16/9] overflow-hidden">
                      <img
                        src={exp.cover.src}
                        alt={exp.cover.alt}
                        className="w-full h-full object-cover hover:scale-[1.02] transition"
                      />
                    </div>

                    <div className="flex items-center gap-2 px-4 py-2 text-xs text-gray-500">
                      <Building2 size={14} />
                      {exp.cover.caption}
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-5">
                    {exp.description}
                  </p>

                  <ul className="space-y-2 mb-5">
                    {exp.highlights.map((h) => (
                      <li key={h} className="text-sm text-gray-600 flex gap-2">
                        <span className="text-gray-400 flex-shrink-0">—</span>
                        <span className="min-w-0">{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {exp.tech.map((t) => {
                      const Icon = techIcons[t];
                      return (
                        <span
                          key={t}
                          className="flex items-center gap-2 px-3 py-1 rounded-full border text-xs bg-white/40"
                          style={{ borderColor: "var(--paper-border)" }}
                        >
                          {Icon && <Icon size={14} />}
                          {t}
                        </span>
                      );
                    })}
                  </div>

                  {/* PDF unchanged */}
                  {exp.pdf && (
                    <div className="mb-6 flex flex-col sm:flex-row sm:items-center gap-4 p-3 rounded-lg border"
                      style={{ borderColor: "var(--paper-border)" }}>
                      <img
                        src={exp.pdf.thumbnail}
                        className="w-[80px] h-[100px] object-cover rounded-md border"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-700">
                          {exp.pdf.title}
                        </p>
                        <p className="text-xs text-gray-500">PDF Document</p>
                      </div>
                      <a
                        href={exp.pdf.src}
                        target="_blank"
                        className="inline-flex min-h-11 items-center gap-2 text-blue-500 text-sm"
                      >
                        <Download size={14} />
                        Download
                      </a>
                    </div>
                  )}

                  {/* ✅ ONLY FIXED PHOTOS SECTION */}
                  <div className="flex flex-wrap gap-2">
                    {exp.photos.slice(0, 5).map((p, pi) => {
                      const isLastVisible = pi === 4;
                      const extraCount = exp.photos.length - 5;

                      return (
                        <button
                          key={pi}
                          onClick={() => openPhoto(i, pi)}
                          aria-label={p.caption || p.alt || `Open work photo ${pi + 1}`}
                          className="w-[64px] sm:w-[72px] h-[58px] sm:h-[64px] overflow-hidden rounded-md border relative flex-shrink-0"
                          style={{ borderColor: "var(--paper-border)" }}
                        >
                          <img
                            src={p.src}
                            alt=""
                            className="w-full h-full object-cover"
                          />

                          {isLastVisible && extraCount > 0 && (
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-xs font-medium">
                              +{extraCount} more
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>

                </motion.div>
              ))}

            </div>
          </div>
        </div>
      </div>

      <Lightbox
        photos={currentPhotos}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onPrev={() =>
          setLightboxIdx((i) =>
            i !== null ? (i - 1 + total) % total : null
          )
        }
        onNext={() =>
          setLightboxIdx((i) =>
            i !== null ? (i + 1) % total : null
          )
        }
      />
    </section>
  );
}
