"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { fade, Heading } from "./Motion";
import Silk from "./Silk";

const email = "work.arahimi@gmail.com";
const details = [
  { label: "Phone", value: "+60 17-901 0993", href: "tel:+60179010993" },
  { label: "LinkedIn", value: "aimanrahimi", href: "https://www.linkedin.com/in/aimanrahimi" },
  { label: "GitHub", value: "Aiman-Rahimi", href: "https://github.com/Aiman-Rahimi" },
  { label: "Location", value: "Kuala Lumpur, Malaysia" },
];

const field =
  "mt-1 block w-full rounded-none border-b border-silk/40 bg-transparent py-2.5 text-lg text-silk transition-colors duration-300 focus:border-silk focus:outline-none";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [opened, setOpened] = useState(false);
  // The two letters from the opening come back together
  const end = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: end, offset: ["start end", "end end"] });
  const left = useTransform(scrollYProgress, [0, 1], ["-38vw", "0vw"]);
  const right = useTransform(scrollYProgress, [0, 1], ["38vw", "0vw"]);
  const bind = (k: keyof typeof form) => ({
    value: form[k],
    required: true,
    className: field,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [k]: e.target.value }),
  });

  // There is no mail server behind this site, so the message goes to the visitor's own email app
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `${form.message}\n\n${form.name}\n${form.email}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <section id="contact" data-tone="silk" className="relative z-10 overflow-hidden bg-claret text-silk">
      <Silk />
      <div className="wrap relative pb-10 pt-24 sm:pt-32 lg:pt-40">
        <Heading>{"Let\u2019s work together"}</Heading>
        <div className="mt-12 grid gap-x-10 gap-y-16 lg:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <motion.div {...fade(0.1)}>
              <p className="max-w-[32rem] text-xl leading-relaxed">
                I&rsquo;m open to full-time roles from February 2027, and interesting freelance projects. Even if you
                just want to talk tech, I&rsquo;m always up for a conversation.
              </p>
              <a
                href={`mailto:${email}`}
                className="mt-10 inline-block break-all border-b border-silk/40 pb-1 font-serif text-[clamp(1.55rem,3.1vw,3rem)] leading-tight transition-colors duration-300 hover:border-silk"
              >
                {email}
              </a>
              <dl className="mt-12 grid max-w-[30rem] grid-cols-2 gap-x-8 gap-y-6">
                {details.map((d) => (
                  <div key={d.label}>
                    <dt className="text-[15px] text-silk/80">{d.label}</dt>
                    <dd>
                      {d.href ? (
                        <a
                          href={d.href}
                          target={d.href.startsWith("http") ? "_blank" : undefined}
                          rel="noreferrer"
                          className="inline-flex min-h-11 items-center underline decoration-silk/40 underline-offset-[6px] transition-colors duration-300 hover:decoration-silk"
                        >
                          {d.value}
                        </a>
                      ) : (
                        <span className="inline-flex min-h-11 items-center">{d.value}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>

          <motion.form {...fade(0.15)} onSubmit={submit} className="space-y-7 lg:col-span-5 lg:col-start-8 lg:pt-4">
            <label className="block text-[15px] text-silk/80">
              Name
              <input type="text" autoComplete="name" {...bind("name")} />
            </label>
            <label className="block text-[15px] text-silk/80">
              Email
              <input type="email" autoComplete="email" {...bind("email")} />
            </label>
            <label className="block text-[15px] text-silk/80">
              Subject
              <input type="text" {...bind("subject")} />
            </label>
            <label className="block text-[15px] text-silk/80">
              Message
              <textarea rows={4} {...bind("message")} className={`${field} resize-none`} />
            </label>
            <button type="submit" className="fill bg-silk text-ink hover:text-silk [--fill:#8c2034]">
              Send message
            </button>
            <p className="text-[15px] text-silk/80" aria-live="polite">
              {opened
                ? `Your email app should be open now. If it isn't, write to ${email}.`
                : "Opens in your email app, ready to send."}
            </p>
          </motion.form>
        </div>

        <div
          ref={end}
          aria-hidden
          className="mt-16 flex justify-center overflow-hidden font-serif text-[clamp(11rem,36vw,40rem)] leading-[1.02] tracking-[-0.03em] lg:mt-24"
        >
          <motion.span style={{ x: left }}>Я</motion.span>
          <motion.span style={{ x: right }}>R</motion.span>
        </div>

        <footer className="mt-6 flex flex-col gap-2 text-[15px] text-silk/80 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Mohamad Aiman Rahimi Bin Rahim</p>
          <a href="#home" className="inline-flex min-h-11 items-center hover:text-silk sm:min-h-0 sm:pr-16">
            Back to top
          </a>
        </footer>
      </div>
    </section>
  );
}
