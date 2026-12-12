import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { IconArrowUp, IconHeartFilled } from "@tabler/icons-react";

/* ── Social icon button ── */
const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/Farruxjon-CODER",
    color: "#ffffff",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/farrux-yusupjanov-260150373",
    color: "#0A66C2",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Telegram",
    href: "https://t.me/xamidovc_dev",
    color: "#1DA1F2",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.258 5.622 5.907-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/xamidovc.dev",
    color: "#EA4C89",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308a10.22 10.22 0 0 0 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4a10.161 10.161 0 0 0 6.29 2.166c1.42 0 2.77-.29 4.006-.816zm-11.62-2.073c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12a28.43 28.43 0 0 0-.788-1.593C7.382 8.64 2.4 8.755 1.94 8.772l-.002.282c0 2.51.93 4.808 2.447 6.563zm-2.303-8.023c.47.008 4.718.058 9.088-1.19A33.836 33.836 0 0 0 8.86 2.37a10.23 10.23 0 0 0-8.778 6.977zm12.67-7.453c.99 1.566 2.16 3.63 3.166 5.7a19.48 19.48 0 0 0 5.758-2.298A10.195 10.195 0 0 0 14.752 2.1zm4.742 6.945a19.918 19.918 0 0 1-5.998 2.445c.198.407.38.82.546 1.234.07.17.138.342.202.512 3.392-.426 6.747.258 7.1.332a10.11 10.11 0 0 0-1.85-4.523z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:yusufjonovfarrux77@gmail.com",
    color: "#00f5ff",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" width="18" height="18">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

/* ── Social icon with animated ring ── */
function SocialIcon({ social, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={social.href}
      aria-label={social.label}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative w-11 h-11 rounded-xl flex items-center justify-center group"
      whileHover={{ y: -5, scale: 1.1 }}
      whileTap={{ scale: 0.92 }}
      data-cursor
    >
      {/* Animated border ring */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 44 44"
        fill="none"
      >
        <motion.rect
          x="1" y="1" width="42" height="42" rx="11"
          stroke={social.color}
          strokeWidth="1.5"
          strokeDasharray="168"
          initial={{ strokeDashoffset: 168 }}
          animate={{ strokeDashoffset: hovered ? 0 : 168 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ filter: hovered ? `drop-shadow(0 0 6px ${social.color}80)` : "none" }}
        />
      </svg>

      {/* Background fill */}
      <motion.div
        className="absolute inset-0 rounded-xl"
        animate={{
          background: hovered ? `${social.color}15` : "rgba(255,255,255,0.04)",
        }}
        transition={{ duration: 0.25 }}
      />

      {/* Icon */}
      <motion.span
        className="relative z-10 transition-colors duration-200"
        style={{ color: hovered ? social.color : "rgba(148,163,184,0.7)" }}
        animate={{
          filter: hovered ? `drop-shadow(0 0 8px ${social.color}80)` : "none",
        }}
      >
        {social.icon}
      </motion.span>
    </motion.a>
  );
}

/* ── Animated gradient divider ── */
function GradientDivider() {
  return (
    <div className="relative h-px w-full overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(0,245,255,0.4), rgba(191,95,255,0.4), transparent)",
        }}
      />
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)",
          width: "30%",
        }}
        animate={{ x: ["−30%", "130%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}
      />
    </div>
  );
}

/* ── Back to top button ── */
function BackToTop() {
  return (
    <motion.button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group flex flex-col items-center gap-1.5 cursor-pointer"
      whileHover={{ y: -3 }}
      data-cursor
    >
      <div className="w-9 h-9 glass rounded-full border border-white/[0.08]
                      flex items-center justify-center group-hover:border-cyan-neon/30
                      transition-colors duration-300">
        <motion.span
          className="text-slate-400 group-hover:text-cyan-neon transition-colors text-sm"
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <IconArrowUp size={16} stroke={2} />
        </motion.span>
      </div>
      <span className="font-mono text-[10px] text-slate-600 tracking-widest uppercase
                       group-hover:text-cyan-neon/60 transition-colors">
        Top
      </span>
    </motion.button>
  );
}

/* ── Main Footer ── */
import { useState } from "react";

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const NAV_COLS = [
    {
      title: "Navigation",
      links: [
        { label: "Home", href: "#home" },
        { label: "About", href: "#about" },
        { label: "Skills", href: "#skills" },
        { label: "Projects", href: "#projects" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      title: "Work",
      links: [
        { label: "Case Studies", href: "#" },
        { label: "Open Source", href: "#" },
        { label: "Side Projects", href: "#" },
        { label: "Writing", href: "#" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "GitHub", href: "https://github.com/Farruxjon-CODER" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/farrux-yusupjanov-260150373" },
        { label: "Telegram", href: "https://t.me/xamidovc_dev" },
        { label: "Instagram", href: "https://www.instagram.com/xamidovc.dev" },
        { label: "Email", href: "mailto:yusufjonovfarrux77@gmail.com" },
      ],
    },
  ];

  return (
    <footer className="relative bg-obsidian overflow-hidden">
      <GradientDivider />

      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-48 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0,245,255,0.04) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
      />

      <div
        ref={ref}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-16"
      >
        {/* Top row */}
        <div className="grid md:grid-cols-4 gap-12 mb-14">

          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="md:col-span-1 flex flex-col gap-5"
          >
            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8">
                <motion.div
                  className="absolute inset-0 rounded-lg"
                  style={{ background: "linear-gradient(135deg, #00f5ff, #bf5fff)" }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />
                <div className="absolute inset-[2px] rounded-[5px] bg-obsidian flex items-center justify-center">
                  <span className="font-display font-bold text-xs gradient-text">FY</span>
                </div>
              </div>
              <span className="font-display font-bold text-white">Farruxjon Yusupjanov</span>
            </div>

            <p className="font-body text-sm text-slate-500 leading-relaxed">
              Building digital products that are fast, accessible, and
              genuinely delightful to use.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2 flex-wrap">
              {SOCIALS.map((s, i) => (
                <SocialIcon key={s.label} social={s} index={i} />
              ))}
            </div>
          </motion.div>

          {/* Nav columns */}
          {NAV_COLS.map((col, ci) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.08 * (ci + 1) }}
              className="flex flex-col gap-4"
            >
              <p className="font-mono text-[10px] text-slate-600 tracking-[0.25em] uppercase">
                {col.title}
              </p>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      className="font-body text-sm text-slate-500 hover:text-white
                                 transition-colors duration-200 flex items-center gap-1.5 group w-fit"
                      whileHover={{ x: 3 }}
                      data-cursor
                    >
                      <span
                        className="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-cyan-neon
                                   transition-colors duration-200 shrink-0"
                      />
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-white/[0.05] mb-8" />

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            <p className="font-mono text-xs text-slate-600">
              © {new Date().getFullYear()} Farruxjon Yusupjanov. All rights reserved.
            </p>
            <span className="hidden sm:block w-1 h-1 rounded-full bg-slate-700" />
            <p className="font-mono text-xs text-slate-700 flex items-center gap-1">
              Crafted with
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="text-red-500/70"
              >
                <IconHeartFilled size={12} />
              </motion.span>
              and too much coffee.
            </p>
          </div>

          <BackToTop />
        </motion.div>
      </div>
    </footer>
  );
}