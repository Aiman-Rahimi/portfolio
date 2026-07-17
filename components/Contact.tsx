"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Link, Send, CheckCircle } from "lucide-react";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, delay },
});

const info = [
  { icon: Mail, label: "Email", value: "work.arahimi@gmail.com", href: "mailto:work.arahimi@gmail.com" },
  { icon: Phone, label: "Phone", value: "+60 11-6223 2686", href: "tel:+601162232686" },
  { icon: MapPin, label: "Location", value: "Kuala Lumpur, Malaysia", href: "#" },
  { icon: Link, label: "LinkedIn", value: "www.linkedin.com/in/aimanrahimi", href: "https://www.linkedin.com/in/aimanrahimi" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 5000);
    }, 1500);
  };

  const inputCls =
    "w-full min-h-11 px-4 py-3 bg-white border border-gray-200 text-gray-900 placeholder-gray-300 text-sm focus:outline-none focus:border-gray-900 transition-colors duration-150";

  return (
    <section id="contact" className="py-20 sm:py-24 lg:py-32" style={{ background: "var(--paper-warm)" }} >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.p {...fade()} className="section-label mb-10">07 — Contact</motion.p>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left */}
          <motion.div {...fade(0.1)}>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Let's work<br />
              <span className="italic">together.</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-12 text-[15px] max-w-sm">
              I'm open to full-time roles, internships, and interesting freelance projects. 
              Even if you just want to talk tech — I'm always up for a conversation.
            </p>

            <div className="space-y-5">
              {info.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-start gap-4 group min-h-11"
                >
                  <div
                    className="w-9 h-9 border border-gray-200 flex items-center justify-center flex-shrink-0 group-hover:border-gray-900 group-hover:bg-gray-900 group-hover:text-white transition-all duration-200 text-gray-400"
                    style={{ borderRadius: "2px" }}
                  >
                    <Icon size={15} />
                  </div>
                  <div className="min-w-0">
                    <p className="section-label mb-0.5">{label}</p>
                    <p className="text-gray-700 text-sm group-hover:text-gray-900 transition-colors break-words">{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div {...fade(0.2)}>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className={inputCls}
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className={inputCls}
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                required
                className={inputCls}
              />
              <textarea
                placeholder="Your message..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                rows={6}
                className={inputCls + " resize-none"}
              />
              <button
                type="submit"
                disabled={loading || sent}
                className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {sent ? (
                  <><CheckCircle size={15} /> Message Sent — I'll be in touch!</>
                ) : loading ? (
                  <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                ) : (
                  <><Send size={15} /> Send Message</>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
