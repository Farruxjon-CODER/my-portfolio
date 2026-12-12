import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { IconDownload } from "@tabler/icons-react";

const ROLES = [
  "Full Stack Developer",
  "Telegram Bot Developer",
  "Vue & React Developer",
  "Mobile App Developer",
  "C# · .NET Developer",
  "Product Builder",
];

function TypingText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) {
      const t = setTimeout(() => setPaused(false), 1200);
      return () => clearTimeout(t);
    }
    const current = ROLES[roleIndex];
    if (!deleting && displayed.length < current.length) {
      const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 65);
      return () => clearTimeout(t);
    }
    if (!deleting && displayed.length === current.length) {
      const t = setTimeout(() => setDeleting(true), 2000);
      return () => clearTimeout(t);
    }
    if (deleting && displayed.length > 0) {
      const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
      return () => clearTimeout(t);
    }
    if (deleting && displayed.length === 0) {
      setDeleting(false);
      setPaused(true);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }
  }, [displayed, deleting, paused, roleIndex]);

  return (
    <span className="font-mono text-cyan-neon text-glow-cyan">
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
        className="inline-block w-[2px] h-[1em] bg-cyan-neon ml-1 align-middle"
      />
    </span>
  );
}

// Animated geometric background
function GeometricBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Neon grid */}
      <div className="absolute inset-0 neon-grid opacity-60" />

      {/* Glowing orbs */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(0,245,255,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 left-1/5 w-80 h-80 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(191,95,255,0.12) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.9, 0.5],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Rotating geometric rings */}
      {[160, 280, 400].map((size, i) => (
        <motion.div
          key={i}
          className="absolute top-1/2 right-16 -translate-y-1/2"
          style={{
            width: size,
            height: size,
            borderRadius: "50%",
            border: `1px solid rgba(0, 245, 255, ${0.15 - i * 0.04})`,
            marginLeft: -size / 2,
            marginTop: -size / 2,
          }}
          animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
          transition={{
            duration: 20 + i * 8,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* Floating particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={`p-${i}`}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: i % 2 === 0 ? "#00f5ff" : "#bf5fff",
            boxShadow: i % 2 === 0
              ? "0 0 6px #00f5ff"
              : "0 0 6px #bf5fff",
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Diagonal slash accent */}
      <div
        className="absolute -right-20 top-0 w-px h-full opacity-20"
        style={{
          background: "linear-gradient(to bottom, transparent, #00f5ff, #bf5fff, transparent)",
          transform: "rotate(15deg) translateX(-200px)",
        }}
      />
    </div>
  );
}

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-obsidian"
    >
      <GeometricBackground />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Overline */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-cyan-neon to-transparent" />
            <span className="font-mono text-xs text-cyan-neon/70 tracking-[0.25em] uppercase">
              Available for hire
            </span>
            <span className="w-2 h-2 rounded-full bg-cyan-neon animate-pulse-slow" />
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-4"
          >
            Hi, I'm{" "}
            <span className="gradient-text">Farruxjon</span>
            <br />
            <span className="text-white/90">Yusupjanov</span>
          </motion.h1>

          {/* Typing role */}
          <motion.div
            variants={itemVariants}
            className="font-mono text-xl md:text-2xl text-slate-400 mb-6 h-8 flex items-center gap-2"
          >
            <span className="text-slate-500">{">"}</span>
            <TypingText />
          </motion.div>

          {/* Bio line */}
          <motion.p
            variants={itemVariants}
            className="font-body text-lg text-slate-400/80 max-w-xl leading-relaxed mb-10"
          >
            I build Telegram bots, payment systems, web apps and APIs.
            Obsessed with clean code, pixel-perfect UI, and products that
            <span className="text-cyan-neon/90"> actually delight</span> users.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <motion.a
              href="#projects"
              className="relative group px-8 py-4 rounded-lg font-display font-semibold text-sm tracking-wide overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #00f5ff, #bf5fff)",
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              data-cursor
            >
              <span className="relative z-10 text-obsidian">View Work</span>
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.4 }}
              />
            </motion.a>

            <motion.a
              href="cv.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 glass px-8 py-4 rounded-lg font-display font-semibold text-sm tracking-wide border border-white/10 text-white/80 hover:text-cyan-neon hover:border-cyan-neon/40 transition-colors duration-300"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              data-cursor
            >
              Download CV <IconDownload size={16} stroke={2} />
            </motion.a>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            variants={itemVariants}
            className="flex gap-8 mt-16 pt-8 border-t border-white/[0.06]"
          >
            {[
              { val: "1.5+", label: "Years Experience" },
              { val: "30+", label: "Repositories" },
              { val: "2000+", label: "App Users" },
            ].map(({ val, label }) => (
              <div key={label} className="flex flex-col gap-1">
                <span className="font-display text-2xl font-bold gradient-text">{val}</span>
                <span className="font-body text-xs text-slate-500 uppercase tracking-wider">{label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="font-mono text-xs text-slate-600 tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-slate-600 to-transparent" />
      </motion.div>
    </section>
  );
}