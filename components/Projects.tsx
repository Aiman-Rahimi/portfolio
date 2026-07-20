"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GitFork, Camera, Database, FileText, Youtube, Image as ImageIcon } from "lucide-react";
import Lightbox, { LightboxPhoto } from "./Lightbox";
import {
  SiReact, SiFirebase, SiGooglemaps, SiOpenai,
  SiNextdotjs, SiPostgresql, SiPrisma, SiTailwindcss,
  SiMongodb, SiExpress, SiNodedotjs, SiJsonwebtokens,
  SiPython, SiFlask, SiChartdotjs, SiPandas,
  SiDotnet, SiSharp, SiExpo, SiTypescript
} from "react-icons/si";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, delay },
});

const techMeta: Record<string, { icon: React.ReactNode; color: string }> = {
  "React Native": { icon: <SiReact size={11} />, color: "#61DAFB" },
  "React":        { icon: <SiReact size={11} />, color: "#61DAFB" },
  "Firebase":     { icon: <SiFirebase size={11} />, color: "#FFCA28" },
  "Google Maps API": { icon: <SiGooglemaps size={11} />, color: "#4285F4" },
  "OpenAI API":   { icon: <SiOpenai size={11} />, color: "#10a37f" },
  "Next.js":      { icon: <SiNextdotjs size={11} />, color: "#555555" },
  "PostgreSQL":   { icon: <SiPostgresql size={11} />, color: "#336791" },
  "Prisma":       { icon: <SiPrisma size={11} />, color: "#2D3748" },
  "Tailwind CSS": { icon: <SiTailwindcss size={11} />, color: "#38BDF8" },
  "MongoDB":      { icon: <SiMongodb size={11} />, color: "#47A248" },
  "Express":      { icon: <SiExpress size={11} />, color: "#555555" },
  "Node.js":      { icon: <SiNodedotjs size={11} />, color: "#339933" },
  "JWT":          { icon: <SiJsonwebtokens size={11} />, color: "#d63aff" },
  "Python":       { icon: <SiPython size={11} />, color: "#3776AB" },
  "Flask":        { icon: <SiFlask size={11} />, color: "#555555" },
  "Chart.js":     { icon: <SiChartdotjs size={11} />, color: "#FF6384" },
  "Pandas":       { icon: <SiPandas size={11} />, color: "#150458" },
  "ASP.NET MVC":  { icon: <SiDotnet size={11} />, color: "#512BD4" },
  "C#":           { icon: <SiSharp size={11} />, color: "#239120" },
  "SQL Server":   { icon: <Database size={11} />, color: "#CC2927" },
  "Expo":         { icon: <SiExpo size={11} />, color: "#000020" },
  "TypeScript":   { icon: <SiTypescript size={11} />, color: "#3178C6" },
};

function TechTag({ name }: { name: string }) {
  const meta = techMeta[name];
  return (
    <span
      className="tag inline-flex items-center gap-1"
      style={{ fontSize: "0.67rem", padding: "0.18rem 0.5rem", whiteSpace: "nowrap" }}
    >
      {meta && (
        <span style={{ color: meta.color, display: "flex", alignItems: "center", flexShrink: 0 }}>
          {meta.icon}
        </span>
      )}
      {name}
    </span>
  );
}

const projects = [
  {
  num: "01",
  title: "EVLife",
  label: "Featured · Mobile · AI · Ongoing FYP",
  description:
    "EVLife is an ongoing Final Year Project (FYP) mobile application developed for electric vehicle (EV) users in Malaysia. The application provides smart EV features including live charging station discovery, intelligent trip planning, EV charging session management, service booking, vehicle analytics, and EVA — an AI-powered assistant that helps users with EV-related information and support in real time.",
  tech: [
    "React Native",
    "Expo",
    "Firebase",
    "Google Maps API",
    "OpenAI API",
    "TypeScript",
  ],
  github: "https://github.com/EVLife-company/ev-life-app.git",
  demo: "",
  featured: true,
  coverImage: "/images/projects/covers/evlife-bg.png",
  poster: "/documents/evlife/EVLife-Poster.png",
  thesisReport: "/documents/evlife/EVLife-Report-Thesis.pdf",
  researchPaper: "/documents/evlife/EVLife-Research-Paper.pdf",
  promoVideo: "https://youtu.be/-WMPvXjB_wg",
  photos: [
    {
      src: "/images/projects/evlife/OnboardingScreen.jpg",
      alt: "EVLife onboarding screen",
      caption: "Modern onboarding experience",
    },
    {
      src: "/images/projects/evlife/Login.jpg",
      alt: "EVLife login screen",
      caption: "Secure authentication system",
    },
    {
      src: "/images/projects/evlife/Homepage.jpg",
      alt: "EVLife homepage",
      caption: "Main application interface",
    },
    {
      src: "/images/projects/evlife/ChargingMap.jpg",
      alt: "Charging station map",
      caption: "Live EV charging station discovery",
    },
    {
      src: "/images/projects/evlife/ChargingSessionScreen.jpg",
      alt: "Charging session screen",
      caption: "Real-time charging session monitoring",
    },
    {
      src: "/images/projects/evlife/ChargingConfirmation.jpg",
      alt: "Charging confirmation",
      caption: "Charging confirmation interface",
    },
    {
      src: "/images/projects/evlife/ReceiptCharging.jpg",
      alt: "Charging receipt details",
      caption: "Detailed charging transaction summary",
    },
    {
      src: "/images/projects/evlife/ChargingReceipt.jpg",
      alt: "Charging receipt",
      caption: "Digital charging receipt",
    },
    {
      src: "/images/projects/evlife/ChargingHistory.jpg",
      alt: "Charging history",
      caption: "Track previous charging sessions",
    },
    {
      src: "/images/projects/evlife/EVA(AI Assistant).jpg",
      alt: "EVA AI assistant",
      caption: "AI-powered EV assistant",
    },
    {
      src: "/images/projects/evlife/BookingSelectVehicle.jpg",
      alt: "Vehicle selection",
      caption: "Select vehicle for service booking",
    },
    {
      src: "/images/projects/evlife/BookingSelectService.jpg",
      alt: "Service selection",
      caption: "Choose preferred vehicle service",
    },
    {
      src: "/images/projects/evlife/BookingSelectSeviceCentre.jpg",
      alt: "Service centre selection",
      caption: "Browse available service centres",
    },
    {
      src: "/images/projects/evlife/BookingSelectDate.jpg",
      alt: "Booking date selection",
      caption: "Select preferred appointment date",
    },
    {
      src: "/images/projects/evlife/BookingSelectTime.jpg",
      alt: "Booking time selection",
      caption: "Choose available appointment time",
    },
    {
      src: "/images/projects/evlife/BookingDescribetheIssue.jpg",
      alt: "Describe issue screen",
      caption: "Describe vehicle issues before booking",
    },
    {
      src: "/images/projects/evlife/ReviewBooking.jpg",
      alt: "Review booking",
      caption: "Review booking details before confirmation",
    },
    {
      src: "/images/projects/evlife/ServiceTracking.jpg",
      alt: "Service tracking",
      caption: "Track ongoing vehicle service progress",
    },
    {
      src: "/images/projects/evlife/VehicleDetails.jpg",
      alt: "Vehicle details",
      caption: "Vehicle information and analytics dashboard",
    },
    {
      src: "/images/projects/evlife/ProfileScreen.jpg",
      alt: "Profile screen",
      caption: "Manage user profile and preferences",
    },
  ] as LightboxPhoto[],
},
  {
    num: "02",
    title: "Rostam Mart",
    label: "Web · ASP.NET MVC · E-Commerce",
    description:
      "ASP.NET MVC e-commerce platform for online grocery shopping, featuring role-based authentication, shopping cart, checkout processing, order tracking, and an admin dashboard with sales reporting.",
    tech: ["ASP.NET MVC", "C#", "SQL Server"],
    github: "https://github.com/Aiman-Rahimi/RostamMart-.git",
    featured: false,
    coverImage: "/images/projects/covers/rostammart-bg.png",
    photos: [
      { src: "/images/projects/rostam/rostam.png", alt: "Rostam Mart landing page hero section with search bar and fresh produce banner", caption: "Homepage" },
      { src: "/images/projects/rostam/rostam (17).png", alt: "Rostam Mart product catalog showing available grocery categories and item listings", caption: "Shop Page" },
      { src: "/images/projects/rostam/rostam (3).png", alt: "Delivery address selection form and checkout order summary breakdown", caption: "Checkout Page" },
      { src: "/images/projects/rostam/rostam (4).png", alt: "Create your account registration form for new customer details", caption: "Sign Up Page" },
      { src: "/images/projects/rostam/rostam (6).png", alt: "Secure login portal with credentials input and demo account information", caption: "Sign In Page" },
      { src: "/images/projects/rostam/rostam (10).png", alt: "Order confirmed success interface screen with green checkmark and receipt reference", caption: "Order Confirmation" },
      { src: "/images/projects/rostam/rostam (9).png", alt: "Detailed transaction invoice receipt modal popup with pricing items checklist", caption: "Order Invoice Receipt" },
      { src: "/images/projects/rostam/rostam (11).png", alt: "Backend administrator control table for viewing and filtering customer orders", caption: "Orders Management" },
      { src: "/images/projects/rostam/rostam (8).png", alt: "Customer account dashboard displaying recent orders tracking history and status tags", caption: "My Orders History" },
      { src: "/images/projects/rostam/rostam (7).png", alt: "Executive performance report summary charting product quantities and category shares", caption: "Executive Summary" },
      { src: "/images/projects/rostam/rostam (5).png", alt: "Admin data dashboard showing key store metrics like total orders and revenue analytics", caption: "Admin Dashboard" },
      { src: "/images/projects/rostam/rostam (2).png", alt: "User shopping cart interface showing selected items, quantities, and cost calculations", caption: "Shopping Cart" },
      { src: "/images/projects/rostam/rostam (12).png", alt: "Admin panel dashboard layout for managing store inventory and stock levels", caption: "Manage Products" },
      { src: "/images/projects/rostam/rostam (13).png", alt: "Form modal for adding a new product listing with title, price, and category selectors", caption: "Add Product" },
      { src: "/images/projects/rostam/rostam (14).png", alt: "Edit existing product details interface for updating prices and inventory counts", caption: "Update Product" },
      { src: "/images/projects/rostam/rostam (15).png", alt: "Detailed product view page for single item displaying descriptions and add-to-cart controls", caption: "Product Detail View" },
      { src: "/images/projects/rostam/rostam (16).png", alt: "User account profile settings page managing personal details and address credentials", caption: "User Profile Center" }
    ] as LightboxPhoto[],
  },
  {
    num: "03",
    title: "Pawsible",
    label: "Web · Full Stack",
    description:
      "Modern pet adoption platform connecting rescue shelters with adopters. Role-based dashboards, application tracking, and a clean matching interface.",
    tech: ["Next.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
    github: "https://github.com/Aiman-Rahimi/pawsible.git",
    demo: "#",
    featured: false,
    coverImage: "/images/projects/covers/pawsible-bg.png",
    photos: [
      { src: "/images/projects/pawsible/pawsible.png", alt: "Pawsible landing page", caption: "Landing page" },
      { src: "/images/projects/pawsible/pawsible (1).png", alt: "The adoption hub sign-in layout split screen with demo account selectors", caption: "Sign In Page" },
      { src: "/images/projects/pawsible/pawsible (2).png", alt: "Features section highlighting high-signal discovery and admin dashboards", caption: "Platform Features" },
      { src: "/images/projects/pawsible/pawsible (3).png", alt: "Step-by-step onboarding process layout from browse to reward", caption: "Adoption Flow Guide" },
      { src: "/images/projects/pawsible/pawsible (4).png", alt: "Pet discovery browse catalog page with filters for animal types", caption: "Adoption listings" },
      { src: "/images/projects/pawsible/pawsible (5).png", alt: "Detailed pet profile view for Peanut displaying traits and health checklists", caption: "Pet Detail View" },
      { src: "/images/projects/pawsible/pawsible (6).png", alt: "Interactive smart matching quiz questionnaire interface", caption: "Smart Matching Quiz" },
      { src: "/images/projects/pawsible/pawsible (7).png", alt: "Community reward ranking leaderboard showing top active adopters", caption: "Rewards Leaderboard" },
      { src: "/images/projects/pawsible/pawsible (8).png", alt: "Saved pets collection collection catalog managing active profiles", caption: "Saved Pets" },
      { src: "/images/projects/pawsible/pawsible (9).png", alt: "User account profile center showing points balance and metadata", caption: "User Profile Center" }
    ] as LightboxPhoto[],
  },
  {
    num: "04",
    title: "Spendly",
    label: "Web · MERN Stack",
    description:
      "Personal finance manager with JWT auth, category-based expense logging, and a dashboard of charts that makes your spending habits uncomfortably visible.",
    tech: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    github: "https://github.com/Aiman-Rahimi/spendly.git",
    demo: "https://spendly-rosy.vercel.app/",
    featured: false,
    coverImage: "/images/projects/covers/spendly-bg.png",
    photos: [
      { src: "/images/projects/spendly/spendly.png", alt: "Expense dashboard", caption: "Dashboard Page" },
      { src: "/images/projects/spendly/spendly2.png", alt: "Add expense modal", caption: "AI Analytics" },
      { src: "/images/projects/spendly/spendly3.png", alt: "Add expense modal", caption: "Income Page" },
      { src: "/images/projects/spendly/spendly4.png", alt: "Add expense modal", caption: "Budget Page" },
      { src: "/images/projects/spendly/spendly5.png", alt: "Add expense modal", caption: "All Expenses Page" },
      { src: "/images/projects/spendly/spendly6.png", alt: "Add expense modal", caption: "Goals Page" },
    ] as LightboxPhoto[],
  },
  {
    num: "05",
    title: "InsightAI",
    label: "Analytics · Python",
    description:
      "Upload any CSV, get instant visual analytics. Chart.js-powered visualisations with one-click PDF report export. Built for non-technical users.",
    tech: ["Python", "Flask", "Chart.js", "Pandas"],
    github: "https://github.com/Aiman-Rahimi/insightAI.git",
    demo: "https://insight-ai-orpin.vercel.app/",
    featured: false,
    coverImage: "/images/projects/covers/insightai-bg.png",
    photos: [
      { src: "/images/projects/insightAI/insight.png", alt: "InsightAI upload screen", caption: "CSV upload" },
      { src: "/images/projects/insightAI/insight2.png", alt: "InsightAI upload screen", caption: "Data Visualization" },
      { src: "/images/projects/insightAI/insight3.png", alt: "InsightAI upload screen", caption: "Data Analytics" },
    ] as LightboxPhoto[],
  },
];

function PhotoStrip({
  photos,
  onOpen,
  maxVisible = 3,
}: {
  photos: LightboxPhoto[];
  onOpen: (idx: number) => void;
  maxVisible?: number;
}) {
  if (!photos.length) return null;
  return (
    <div>
      <p className="section-label mb-2.5 flex items-center gap-1.5">
        <Camera size={10} />
        Gallery
      </p>
      <div className="flex gap-1.5 flex-wrap">
        {photos.slice(0, maxVisible).map((photo, i) => {
          const isLastVisible = i === maxVisible - 1;
          const extraCount = photos.length - maxVisible;

          return (
            <button
              key={i}
              onClick={() => onOpen(i)}
              aria-label={photo.caption || photo.alt || `Open photo ${i + 1}`}
              className="group relative overflow-hidden flex items-center justify-center"
              style={{
                width: "56px",
                height: "48px",
                borderRadius: "2px",
                border: "1px solid var(--paper-border)",
                background: "var(--paper-warm)",
                flexShrink: 0,
              }}
            >
              <Camera size={14} className="text-gray-300 absolute" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt=""
                className="relative w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                onError={(e) => {
                  const img = e.currentTarget as HTMLImageElement;
                  img.style.visibility = "hidden";
                }}
              />

              <div
                className={`absolute inset-0 flex items-center justify-center transition-opacity ${
                  isLastVisible && extraCount > 0
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100"
                }`}
                style={{
                  background:
                    isLastVisible && extraCount > 0
                      ? "rgba(0,0,0,0.65)"
                      : "rgba(10,10,10,0.45)",
                }}
              >
                {isLastVisible && extraCount > 0 ? (
                  <span className="text-white text-xs font-semibold">
                    +{extraCount}
                  </span>
                ) : (
                  <Camera size={11} color="white" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Projects() {
  const [lbProject, setLbProject] = useState<number | null>(null);
  const [lbPhoto, setLbPhoto] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const currentPhotos = lbProject !== null ? projects[lbProject].photos : [];
  const total = currentPhotos.length;

  const openLb = (projIdx: number, photoIdx: number) => { setLbProject(projIdx); setLbPhoto(photoIdx); };
  const closeLb = () => { setLbProject(null); setLbPhoto(null); };

  const INITIAL_COUNT = 6; // how many non-featured cards show before "Show more"
  const nonFeatured = projects.filter(p => !p.featured);
  const visibleProjects = showAll ? nonFeatured : nonFeatured.slice(0, INITIAL_COUNT);
  const hasMore = nonFeatured.length > INITIAL_COUNT;

  return (
    <section id="projects" className="py-20 sm:py-24 lg:py-32" style={{ background: "var(--paper-warm)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.p {...fade()} className="section-label mb-10">03 — Projects</motion.p>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-6">
          <motion.h2 {...fade(0.1)} className="text-3xl sm:text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "Playfair Display, serif" }}>
            Things I&apos;ve<br /><span className="italic">built.</span>
          </motion.h2>
          <motion.p {...fade(0.15)} className="text-gray-400 text-sm text-right hidden md:block">
            A selection of projects spanning mobile, web, and AI.
          </motion.p>
        </div>

        {/* Featured project — EVLife, full width with illustration */}
        {projects.filter(p => p.featured).map((p) => {
          const projIdx = projects.findIndex(x => x.title === p.title);
          return (
            <motion.div key={p.title} {...fade(0.1)}
              className="card-hover border border-gray-200 bg-white relative overflow-hidden mb-5 group"
              style={{ borderRadius: "6px" }}>

              {/* Illustration anchored to the right, faded into the white card */}
              <div
                className="absolute inset-y-0 right-0 hidden sm:block"
                style={{ width: "58%", opacity: 0.9 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.coverImage}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover object-right"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.visibility = "hidden"; }}
                />
                {/* Soft fade so the illustration blends into the white card rather than cutting off */}
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to right, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 28%)" }}
                />
              </div>

              <div className="relative p-6 sm:p-10 md:p-12 w-full sm:max-w-[52%]">
                <div className="flex items-start justify-between gap-4 mb-5 sm:mb-6">
                  <p className="section-label">{p.label}</p>
                  <span className="text-3xl sm:text-4xl font-bold text-gray-100 select-none flex-shrink-0" style={{ fontFamily: "Playfair Display, serif" }}>
                    {p.num}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
                  {p.title}
                </h3>

                <p className="text-gray-500 leading-relaxed mb-5 text-[13.5px] sm:text-[14px]">{p.description}</p>

                <div className="mb-5">
                  <PhotoStrip photos={p.photos} onOpen={(pi) => openLb(projIdx, pi)} maxVisible={5} />
                </div>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {p.tech.map((t) => <TechTag key={t} name={t} />)}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a href={p.github} className={p.demo ? "btn-outline text-xs py-2 px-4" : "btn-primary text-xs py-2 px-4"}>
                    <GitFork size={13} /> Code
                  </a>
                  {p.demo && (
                    <a href={p.demo} className="btn-primary text-xs py-2 px-4">
                      Live Demo <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>

                {/* Resources: poster, thesis, paper, promo video */}
                {((p as any).poster || (p as any).thesisReport || (p as any).researchPaper || (p as any).promoVideo) && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {(p as any).poster && (
                      <a href={(p as any).poster} target="_blank" rel="noopener noreferrer"
                        className="btn-outline inline-flex items-center justify-center gap-1 min-w-[140px] h-8 text-[11px] px-3">
                        <ImageIcon size={12} /> Poster
                      </a>
                    )}
                    {(p as any).thesisReport && (
                      <a href={(p as any).thesisReport} target="_blank" rel="noopener noreferrer"
                        className="btn-outline inline-flex items-center justify-center gap-1 min-w-[140px] h-8 text-[11px] px-3">
                        <FileText size={12} /> Thesis Report
                      </a>
                    )}
                    {(p as any).researchPaper && (
                      <a href={(p as any).researchPaper} target="_blank" rel="noopener noreferrer"
                        className="btn-outline inline-flex items-center justify-center gap-1 min-w-[140px] h-8 text-[11px] px-3">
                        <FileText size={12} /> Research Paper
                      </a>
                    )}
                    {(p as any).promoVideo && (
                      <a href={(p as any).promoVideo} target="_blank" rel="noopener noreferrer"
                        className="btn-outline inline-flex items-center justify-center gap-1 min-w-[140px] h-8 text-[11px] px-3">
                        <Youtube size={12} /> Promo Video
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}

        {/* Other projects — compact 2x2 grid, same light illustration style */}
        <div className="grid sm:grid-cols-2 gap-5">
          {visibleProjects.map((p, i) => {
            const projIdx = projects.findIndex(x => x.title === p.title);
            return (
              <motion.div
                key={p.title}
                {...fade(0.1 + (i % INITIAL_COUNT) * 0.06)}
                className="card-hover border border-gray-200 bg-white relative overflow-hidden group flex flex-col"
                style={{ borderRadius: "6px", minHeight: "340px" }}
              >
                {/* Illustration band across the upper-mid area, fading to white at the edges */}
                <div className="absolute inset-y-0 right-0 hidden sm:block" style={{ width: "65%", opacity: 1 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.coverImage}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ objectPosition: "center center" }}
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.visibility = "hidden"; }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(to right, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 30%)" }}
                  />
                </div>

                <div className="relative flex flex-col flex-1 p-6 w-full sm:max-w-[70%]">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <p className="section-label" style={{ fontSize: "0.62rem" }}>{p.label}</p>
                    <span className="text-2xl font-bold text-gray-200 select-none flex-shrink-0 leading-none" style={{ fontFamily: "Playfair Display, serif" }}>
                      {p.num}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "Playfair Display, serif" }}>
                    {p.title}
                  </h3>

                  <p className="text-gray-500 text-[13px] leading-relaxed mb-4">
                    {p.description}
                  </p>

                  <div className="mb-4">
                    <PhotoStrip photos={p.photos} onOpen={(pi) => openLb(projIdx, pi)} maxVisible={3} />
                  </div>

                  <div className="flex-1" />

                  <div className="ruled-line mb-4" />

                  <div className="flex flex-wrap gap-1 mb-4">
                    {p.tech.map((t) => <TechTag key={t} name={t} />)}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
  
                    <a href={p.github}
                      className={p.demo ? "btn-outline text-[11px] py-1.5 px-3" : "btn-primary text-[11px] py-1.5 px-3"}
                      style={{ width: "fit-content" }}
                    >
                      <GitFork size={11} /> Code
                    </a>
                    {p.demo && (
                      <a href={p.demo} className="btn-primary text-[11px] py-1.5 px-3">
                        Demo <ArrowUpRight size={11} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {hasMore && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setShowAll((v) => !v)}
              className="btn-outline text-xs py-2 px-6"
            >
              {showAll ? "Show less" : `Show ${nonFeatured.length - INITIAL_COUNT} more project${nonFeatured.length - INITIAL_COUNT > 1 ? "s" : ""}`}
            </button>
          </div>
        )}
      </div>

      <Lightbox
        photos={currentPhotos}
        index={lbPhoto}
        onClose={closeLb}
        onPrev={() => setLbPhoto((idx) => (idx !== null ? (idx - 1 + total) % total : null))}
        onNext={() => setLbPhoto((idx) => (idx !== null ? (idx + 1) % total : null))}
      />
    </section>
  );
}
