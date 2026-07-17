"use client";
import { motion } from "framer-motion";
import { GitFork, Link, Mail, ArrowUpRight } from "lucide-react";

const socials = [
  { icon: GitFork, href: "https://github.com/Aiman-Rahimi", label: "GitHub" },
  { icon: Link, href: "https://www.linkedin.com/in/aimanrahimi", label: "LinkedIn" },
  { icon: Mail, href: "mailto:work.arahimi@gmail.com", label: "Email" },
];

const navLinks = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Lifestyle", id: "lifestyle" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--ink)", color: "var(--paper)" }} className="py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top row */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-10 pb-10 sm:pb-12 border-b border-white/10">
          <div>
            <div
              className="text-2xl sm:text-3xl font-bold mb-2"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Aiman<span className="italic"> Rahimi</span>
            </div>
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
              Software Engineer · Full Stack Developer
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-3">
            {navLinks.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}
                className="text-sm transition-colors min-h-11"
                style={{ color: "rgba(255,255,255,0.5)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,1)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="w-11 h-11 border flex items-center justify-center transition-all duration-200 hover:bg-white hover:text-gray-900"
                style={{ borderColor: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.5)", borderRadius: "2px" }}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* CTA strip */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-10 pb-10 border-b border-white/10">
          <p className="text-xl sm:text-2xl font-bold" style={{ fontFamily: "Playfair Display, serif", color: "rgba(255,255,255,0.9)" }}>
            Open to new opportunities.
          </p>
          <a
            href="mailto:work.arahimi@gmail.com"
            className="flex items-center gap-2 text-sm font-medium transition-colors break-all min-h-11"
            style={{ color: "rgba(255,255,255,0.6)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
          >
            work.arahimi@gmail.com
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
          <p>© {new Date().getFullYear()} Mohamad Aiman Rahimi Bin Rahim. All rights reserved.</p>
          <p>Built with Next.js · Framer Motion · Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
