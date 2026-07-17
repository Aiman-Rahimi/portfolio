"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Calendar, Users, ChevronLeft, ChevronRight } from "lucide-react";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, delay },
});

type Activity = {
  id: number;
  category: string;
  categoryColor: string;
  title: string;
  date: string;
  location: string;
  people?: string;
  description: string;
  photos: { src: string; alt: string }[];
};

const activities: Activity[] = [
  {
    id: 1,
    category: "Final Year Project",
    categoryColor: "#10b981",
    title: "Final Year Project (FYP) Showcase",
    date: "June 2026",
    location: "University Campus",
    people: "Project Team & Evaluators",
    description:
      "Presented our Final Year Project (FYP) to a panel of academic and industry evaluators, demonstrating the system architecture, security implementation, and core functionalities.",
    photos: [
      { src: "/images/activities/fyp/fyp1.jpeg", alt: "FYP Project Poster and Exhibition Setup" },
      { src: "/images/activities/fyp/fyp2.jpeg", alt: "Live System Demonstration to Evaluators" },
      { src: "/images/activities/fyp/fyp3.jpeg", alt: "Group Photo with Team Members and Project" }
    ],
  },
{
    id: 2,
    category: "Industrial Visit",
    categoryColor: "#0284c7",
    title: "Industrial Visit to Bank Islam HQ",
    date: "April 2026",
    location: "Menara Bank Islam, Kuala Lumpur",
    people: "UniKL MIIT Students",
    description:
      "Visited Bank Islam Headquarters to gain insights into corporate operations, financial technology infrastructure, and career opportunities for technology students.",
    photos: [
      { 
        src: "/images/activities/bankislam/bankislam.jpeg", 
        alt: "Students gathered at the outdoor rooftop area during the office tour" 
      },
      { 
        src: "/images/activities/bankislam/bankislam%20(1).jpeg", 
        alt: "Students arriving at the main entrance of Bank Islam" 
      },
      { 
        src: "/images/activities/bankislam/bankislam%20(2).jpeg", 
        alt: "Students receiving a briefing session from a Bank Islam representative inside the office" 
      },
      { 
        src: "/images/activities/bankislam/bankislam%20(3).jpeg", 
        alt: "Students attending a presentation by a speaker in the Bank Islam seminar room" 
      },
      { 
        src: "/images/activities/bankislam/bankislam%20(4).jpeg", 
        alt: "Bank Islam neon corporate signage featuring the hashtags WeBuildLivesNotJustCareers and GoBeyondAtBankIslam" 
      },
      { 
        src: "/images/activities/bankislam/bankislam%20(5).jpeg", 
        alt: "Large digital display screen showing current Bank Islam campaigns at the lobby area" 
      }
    ],
  },
  {
    id: 3,
    category: "Technopreneurship",
    categoryColor: "#ec4899",
    title: "Mash & Melt Business Plan & Showcase",
    date: "January 2026",
    location: "UniKL MIIT, Kuala Lumpur",
    people: "10-Member Project Team",
    description:
      "Developed a comprehensive business plan and successfully generated RM1,840.00 in total sales, achieving a solid net profit of RM720.86 within the event duration. Handled lean cost management, pre-order marketing strategies, and high-volume food production under a structured 10-member team organization.",
    photos: [
      { 
        src: "/images/activities/techno/technofest.jpeg", 
        alt: "Mash & Melt professional branding and official logo display" 
      },
      { 
        src: "/images/activities/techno/technofest (1).jpeg", 
        alt: "Mash & Melt professional branding and official logo display" 
      },
      { 
        src: "/images/activities/techno/technofest (2).jpeg", 
        alt: "Official promotional menu poster showcasing the Loaded Potato Cheese Bowl and Blue Lemon Soda" 
      },
      { 
        src: "/images/activities/techno/technofest (3).jpeg", 
        alt: "Team organization chart showing leadership, finance, logistics, and marketing roles" 
      },
      { 
        src: "/images/activities/techno/technofest (4).jpeg", 
        alt: "Team organization chart showing leadership, finance, logistics, and marketing roles" 
      },
      { 
        src: "/images/activities/techno/technofest (5).jpeg", 
        alt: "Team organization chart showing leadership, finance, logistics, and marketing roles" 
      }
    ],
  },
  {
    id: 4,
    category: "Tech Conference",
    categoryColor: "#ea4335",
    title: "DevFest Kuala Lumpur 2025",
    date: "December 2025",
    location: "Asia Pacific University of Technology & Innovation (APU)",
    people: "Attendee",
    description:
      "Attended DevFest KL 2025 (GDG KL x Cloud KL), participating in deep-dive technical talks and workshops covering Cloud, AI, Web, Mobile, Firebase, and Flutter. Gained valuable insights into contemporary development practices, including building AI applications entirely in Dart.",
    photos: [
      { 
        src: "/images/activities/devfest/devfest%20(1).jpeg", 
        alt: "Official DevFest 2025 event merchandise, shirt graphics, Google cookie, and lanyard swag setup" 
      },
      { 
        src: "/images/activities/devfest/devfest%20(2).jpeg", 
        alt: "Presentation slide showing the session titled 'From Server to Screen: Your First AI Apps Build Entirely in Dart'" 
      },
      { 
        src: "/images/activities/devfest/devfest%20(3).jpeg", 
        alt: "Large DevFest GDG KL x Cloud KL event backdrop and registration banner wall at the venue entrance" 
      },
      { 
        src: "/images/activities/devfest/devfest%20(4).jpeg", 
        alt: "Holding the official DevFest 2025 Attendee pass badge with the name Aiman written on it" 
      },
      { 
        src: "/images/activities/devfest/devfest%20(5).jpeg", 
        alt: "Main hall stage presentation screen welcoming participants to DevFest 2025 Day 1" 
      }
    ],
  },
  {
    id: 5,
    category: "Sports",
    categoryColor: "#059669",
    title: "Phantom Sports Carnival 2025",
    date: "November 2025",
    location: "UniKL MIIT, Kuala Lumpur",
    people: "Team Member / Committee",
    description:
      "Participated as a key team member and supported the committee management during the Phantom Sports Carnival 2025 organized by UniKL MIIT. Successfully competed in the intense futsal tournament, securing a proud 3rd place finish and bringing home the bronze medal.",
    photos: [
      { 
        src: "/images/activities/futsal/futsal%20(1).jpeg", 
        alt: "The event committee desk under the tent managing registration and scores, with participants nearby" 
      },
      { 
        src: "/images/activities/futsal/futsal%20(2).jpeg", 
        alt: "Holding three bronze medals earned for securing 3rd Place in the Futsal category at Phantom Sports Carnival 2025" 
      },
      { 
        src: "/images/activities/futsal/futsal%20(3).jpeg", 
        alt: "Futsal team members resting and strategizing by the court sidelines during the tournament break" 
      }
    ],
  },
  {
    id: 6,
    category: "Volunteering",
    categoryColor: "#2563eb",
    title: "World Family Doctor Day 2025: Fit CPR Run",
    date: "July 2025",
    location: "Academy of Medicine of Malaysia, Putrajaya",
    people: "Event Crew",
    description:
      "Contributed as an event crew member for the 'Fit CPR Run' held in conjunction with World Family Doctor Day 2025. Assisted in logistical execution and managed operations at designated water stations along the track, successfully supporting the event's entry into the Malaysia Book of Records for the 'Most Participants in a CPR Themed Run'.",
    photos: [
      { 
        src: "/images/activities/doctorday/doctorday%20(5).jpeg", 
        alt: "Official World Family Doctor Day 2025 Fit CPR Run event backdrop banner in front of the Akademi Perubatan Malaysia building" 
      },
      { 
        src: "/images/activities/doctorday/doctorday%20(1).jpeg", 
        alt: "Close-up of the official purple and teal event Crew pass badge with the Malaysia Book of Records branding" 
      },
      { 
        src: "/images/activities/doctorday/doctorday%20(2).jpeg", 
        alt: "Crew members handing out water bottles to running participants along the green outdoor route" 
      },
      { 
        src: "/images/activities/doctorday/doctorday%20(3).jpeg", 
        alt: "Crowd of participants gathered around tents near the official finish line archway area" 
      },
      { 
        src: "/images/activities/doctorday/doctorday%20(4).jpeg", 
        alt: "An official event Water Station sign stand next to a supply table staffed by event crew members" 
      }
    ],
  },
  {
    id: 7,
    category: "Workshop",
    categoryColor: "#db2777",
    title: "FutureBiz & Process Automation Workshop with AEON Bank",
    date: "June 2025",
    location: "UniKL MIIT, Kuala Lumpur",
    people: "Participant",
    description:
      "Attended the 'FutureBiz Workshop: Process Automation Using AI' powered by AEON Bank. Gained core knowledge on digital banking transformation, shariah-compliant digital solutions, and practical frameworks for optimizing business processes through intelligent automated systems with insights from AEON Bank's leadership team including their CTO.",
    photos: [
      { 
        src: "/images/activities/aeon/aeon%20(2).jpeg", 
        alt: "Large group photo of students, kids, and AEON Bank representatives inside the lecture hall making hand signs" 
      },
      { 
        src: "/images/activities/aeon/aeon%20(3).jpeg", 
        alt: "Group photo in front of the presentation screen alongside the main speaker, the Chief Technology Officer of AEON Bank wearing a bright pink shirt" 
      },
      { 
        src: "/images/activities/aeon/aeon%20(1).jpeg", 
        alt: "Speaker presenting a corporate digital transformation roadmap slide to an audience of students during the seminar" 
      }
    ],
  }
];

// Lightbox — object-fit: contain so full original photo shows, never cropped
function ActivityLightbox({
  photos,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  photos: { src: string; alt: string }[];
  index: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  if (index === null) return null;
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: "rgba(0,0,0,0.92)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative max-w-3xl w-full"
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className="w-full flex items-center justify-center"
            style={{ maxHeight: "75vh", background: "rgba(255,255,255,0.03)", borderRadius: "4px" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photos[index].src}
              alt={photos[index].alt}
              className="rounded-sm"
              style={{ maxHeight: "75vh", maxWidth: "100%", width: "auto", objectFit: "contain" }}
            />
          </div>
          <div className="flex items-center justify-between mt-3 px-1">
            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem", letterSpacing: "0.1em" }}>
              {index + 1} / {photos.length}
            </span>
            <div className="flex gap-2">
              <button onClick={onPrev} className="min-h-11 min-w-11 px-3 py-1.5 border border-white/20 text-white/60 hover:text-white hover:border-white/50 transition-all text-xs">←</button>
              <button onClick={onNext} className="min-h-11 min-w-11 px-3 py-1.5 border border-white/20 text-white/60 hover:text-white hover:border-white/50 transition-all text-xs">→</button>
            </div>
          </div>
          <button onClick={onClose} className="absolute -top-12 right-0 min-h-11 min-w-11 flex items-center justify-center text-white/50 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// Single letterboxed thumbnail: blurred version of the same photo fills the square
// as a backdrop, the real photo sits on top with object-fit: contain so nothing
// gets cropped — portrait selfies and wide group shots both look intentional.
function LetterboxThumb({ photo, onClick, showOverlay, overlayText }: {
  photo: { src: string; alt: string };
  onClick: () => void;
  showOverlay?: boolean;
  overlayText?: string;
}) {
  const [broken, setBroken] = useState(false);
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      aria-label={photo.alt || "Open activity photo"}
      className="group relative overflow-hidden"
      style={{ aspectRatio: "1", borderRadius: "2px", border: "1px solid var(--paper-border)" }}
    >
      {!broken ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo.src}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ filter: "blur(14px) brightness(0.75) saturate(1.1)", transform: "scale(1.3)" }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo.src}
            alt=""
            className="relative w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
            onError={() => setBroken(true)}
          />
        </>
      ) : (
        <div
          className="w-full h-full flex items-center justify-center"
          style={{ background: "var(--paper-warm)", color: "var(--ink-ghost)", fontSize: "10px" }}
        >
          photo
        </div>
      )}
      {showOverlay && (
        <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(10,10,10,0.65)" }}>
          <span style={{ color: "white", fontSize: "0.8rem", fontWeight: 600 }}>{overlayText}</span>
        </div>
      )}
      {!showOverlay && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: "rgba(10,10,10,0.15)" }} />
      )}
    </button>
  );
}

// Photo grid with +N overlay (used in the teaser card — truncates to MAX_VISIBLE)
function PhotoGrid({ photos, onOpen }: { photos: { src: string; alt: string }[]; onOpen: (idx: number) => void }) {
  const MAX_VISIBLE = 4;
  const visible = photos.slice(0, MAX_VISIBLE);
  const extra = photos.length - MAX_VISIBLE;

  return (
    <div className="grid grid-cols-4 gap-1 mt-4">
      {visible.map((photo, i) => (
        <LetterboxThumb
          key={i}
          photo={photo}
          onClick={() => onOpen(i)}
          showOverlay={i === MAX_VISIBLE - 1 && extra > 0}
          overlayText={`+${extra}`}
        />
      ))}
    </div>
  );
}

// Full detail modal — shown when "VIEW ALL PHOTOS" is clicked.
// Full un-clamped description + every photo (no +N truncation).
function ActivityDetailModal({
  activity,
  onClose,
  onOpenPhoto,
}: {
  activity: Activity;
  onClose: () => void;
  onOpenPhoto: (idx: number) => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: "rgba(0,0,0,0.6)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative w-full bg-white overflow-y-auto"
          style={{ maxWidth: "640px", maxHeight: "85vh", borderRadius: "6px" }}
          initial={{ scale: 0.95, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 10 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 min-h-11 min-w-11 flex items-center justify-center bg-white/90 hover:bg-white transition-colors"
            style={{ borderRadius: "50%", border: "1px solid var(--paper-border)" }}
          >
            <X size={18} />
          </button>

          <div className="p-6 sm:p-8">
            <span
              className="inline-block mb-3"
              style={{
                fontSize: "0.65rem",
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                padding: "0.18rem 0.55rem",
                background: `${activity.categoryColor}12`,
                color: activity.categoryColor,
                border: `1px solid ${activity.categoryColor}30`,
                borderRadius: "2px",
                fontFamily: "Epilogue, sans-serif",
              }}
            >
              {activity.category}
            </span>

            <h3 className="text-2xl font-bold mb-3 leading-snug pr-8" style={{ fontFamily: "Playfair Display, serif" }}>
              {activity.title}
            </h3>

            <div className="flex flex-wrap gap-3 mb-4">
              <span className="flex items-center gap-1 text-gray-400" style={{ fontSize: "0.75rem" }}>
                <Calendar size={11} /> {activity.date}
              </span>
              <span className="flex items-center gap-1 text-gray-400" style={{ fontSize: "0.75rem" }}>
                <MapPin size={11} /> {activity.location}
              </span>
              {activity.people && (
                <span className="flex items-center gap-1 text-gray-400" style={{ fontSize: "0.75rem" }}>
                  <Users size={11} /> {activity.people}
                </span>
              )}
            </div>

            <p className="text-gray-600 text-[14px] leading-relaxed mb-6">
              {activity.description}
            </p>

            {activity.photos.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
                {activity.photos.map((photo, i) => (
                  <LetterboxThumb key={i} photo={photo} onClick={() => onOpenPhoto(i)} />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Activities() {
  const [lbActivity, setLbActivity] = useState<number | null>(null);
  const [lbPhoto, setLbPhoto] = useState<number | null>(null);
  const [detailActivity, setDetailActivity] = useState<number | null>(null);
  const [current, setCurrent] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const currentPhotos = lbActivity !== null ? activities[lbActivity].photos : [];
  const total = currentPhotos.length;

  // Thumbnail in the teaser card -> straight to zoomed photo
  const openLb = (actIdx: number, photoIdx: number) => { setLbActivity(actIdx); setLbPhoto(photoIdx); };
  const closeLb = () => { setLbActivity(null); setLbPhoto(null); };

  // "VIEW ALL PHOTOS" -> full detail modal (full description + all photos)
  const openDetail = (actIdx: number) => setDetailActivity(actIdx);
  const closeDetail = () => setDetailActivity(null);

  // Clicking a photo inside the detail modal -> zoom it, keep the same activity index
  const openPhotoFromDetail = (photoIdx: number) => {
    if (detailActivity === null) return;
    setLbActivity(detailActivity);
    setLbPhoto(photoIdx);
  };

  const scrollTo = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const cards = container.querySelectorAll<HTMLDivElement>(".activity-card");
    if (cards[index]) {
      cards[index].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
      setCurrent(index);
    }
  };

  const prev = () => scrollTo(Math.max(0, current - 1));
  const next = () => scrollTo(Math.min(activities.length - 1, current + 1));

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;
    const cards = container.querySelectorAll<HTMLDivElement>(".activity-card");
    let closest = 0;
    let minDist = Infinity;
    cards.forEach((card, i) => {
      const dist = Math.abs(card.getBoundingClientRect().left - container.getBoundingClientRect().left);
      if (dist < minDist) { minDist = dist; closest = i; }
    });
    setCurrent(closest);
  };

  return (
    <section id="lifestyle" className="py-20 sm:py-24 lg:py-32" style={{ background: "var(--paper)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.p {...fade()} className="section-label mb-10">04 — Beyond Code</motion.p>

        <div className="flex items-end justify-between mb-10 sm:mb-14 gap-4 sm:gap-6">
          <motion.h2
            {...fade(0.1)}
            className="text-3xl sm:text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Life outside<br />
            <span className="italic">the screen.</span>
          </motion.h2>

          <motion.div {...fade(0.15)} className="flex items-center gap-3">
            <span className="text-gray-400 text-sm hidden md:block mr-2">
              {current + 1} of {activities.length}
            </span>
            <button
              onClick={prev}
              disabled={current === 0}
              className="flex items-center justify-center transition-all"
              style={{
                width: "40px", height: "40px",
                border: "1px solid var(--paper-border)",
                borderRadius: "2px",
                background: current === 0 ? "transparent" : "var(--ink)",
                color: current === 0 ? "var(--ink-ghost)" : "var(--paper)",
                cursor: current === 0 ? "not-allowed" : "pointer",
              }}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={next}
              disabled={current === activities.length - 1}
              className="flex items-center justify-center transition-all"
              style={{
                width: "40px", height: "40px",
                border: "1px solid var(--paper-border)",
                borderRadius: "2px",
                background: current === activities.length - 1 ? "transparent" : "var(--ink)",
                color: current === activities.length - 1 ? "var(--ink-ghost)" : "var(--paper)",
                cursor: current === activities.length - 1 ? "not-allowed" : "pointer",
              }}
            >
              <ChevronRight size={16} />
            </button>
          </motion.div>
        </div>

        {/* CSS Scroll Snap Slider */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="activity-scroll flex gap-4 pb-4 -mx-4 sm:mx-0 px-4 sm:px-0"
          style={{
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <style>{`.activity-scroll::-webkit-scrollbar { display: none; }`}</style>

          {activities.map((activity, i) => (
            <div
              key={activity.id}
              onClick={() => openDetail(i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === "Enter") openDetail(i); }}
              className="activity-card card-hover border border-gray-200 bg-white p-6 flex flex-col flex-shrink-0"
              style={{
                width: "min(86vw, 350px)",
                minWidth: "min(86vw, 280px)",
                height: "420px",
                borderRadius: "4px",
                scrollSnapAlign: "start",
                cursor: "pointer",
              }}
            >
              {/* Category badge */}
              <span
                className="inline-block mb-3 self-start"
                style={{
                  fontSize: "0.65rem",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  padding: "0.18rem 0.55rem",
                  background: `${activity.categoryColor}12`,
                  color: activity.categoryColor,
                  border: `1px solid ${activity.categoryColor}30`,
                  borderRadius: "2px",
                  fontFamily: "Epilogue, sans-serif",
                }}
              >
                {activity.category}
              </span>

              <h3
                className="text-lg font-bold mb-3 leading-snug"
                style={{
                  fontFamily: "Playfair Display, serif",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  minHeight: "2.6em",
                }}
              >
                {activity.title}
              </h3>

              <div className="flex flex-wrap gap-3 mb-3">
                <span className="flex items-center gap-1 text-gray-400" style={{ fontSize: "0.7rem" }}>
                  <Calendar size={10} /> {activity.date}
                </span>
                <span className="flex items-center gap-1 text-gray-400" style={{ fontSize: "0.7rem" }}>
                  <MapPin size={10} /> {activity.location}
                </span>
                {activity.people && (
                  <span className="flex items-center gap-1 text-gray-400" style={{ fontSize: "0.7rem" }}>
                    <Users size={10} /> {activity.people}
                  </span>
                )}
              </div>

              <p
                className="text-gray-500 text-[13px] leading-relaxed"
                style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {activity.description}
              </p>

              <div className="mt-auto">
                {activity.photos.length > 0 && (
                  <PhotoGrid photos={activity.photos} onOpen={(pi) => openLb(i, pi)} />
                )}

                {activity.photos.length > 0 && (
                  <button
                    onClick={(e) => { e.stopPropagation(); openDetail(i); }}
                    className="mt-3 flex items-center gap-1 text-gray-400 hover:text-gray-700 transition-colors self-start"
                    style={{ fontSize: "0.68rem", letterSpacing: "0.08em", fontFamily: "Epilogue, sans-serif" }}
                  >
                    VIEW ALL PHOTOS <ChevronRight size={10} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Dot indicators */}
        <div className="flex gap-1.5 mt-5">
          {activities.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              style={{
                width: i === current ? "20px" : "6px",
                height: "6px",
                borderRadius: "3px",
                background: i === current ? "var(--ink)" : "var(--ink-ghost)",
                transition: "all 0.3s ease",
                border: "none",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      </div>

      {detailActivity !== null && (
        <ActivityDetailModal
          activity={activities[detailActivity]}
          onClose={closeDetail}
          onOpenPhoto={openPhotoFromDetail}
        />
      )}

      <ActivityLightbox
        photos={currentPhotos}
        index={lbPhoto}
        onClose={closeLb}
        onPrev={() => setLbPhoto((idx) => (idx !== null ? (idx - 1 + total) % total : null))}
        onNext={() => setLbPhoto((idx) => (idx !== null ? (idx + 1) % total : null))}
      />
    </section>
  );
}