import { useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { IconArrowRight } from "@tabler/icons-react";

/* ── Tilt card with magnetic effect ── */
function TiltCard() {
  const cardRef = useRef(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 150, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const glowX = useTransform(springX, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(springY, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => { rawX.set(0); rawY.set(0); };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 800 }}
      className="relative w-full max-w-sm mx-auto aspect-[3/4] rounded-2xl overflow-hidden cursor-none group"
      data-cursor
    >
      {/* Dynamic highlight that follows cursor */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10"
        style={{
          background: useTransform(
            [glowX, glowY],
            ([x, y]) =>
              `radial-gradient(circle at ${x} ${y}, rgba(0,245,255,0.15) 0%, transparent 60%)`
          ),
        }}
      />

      {/* Outer neon border */}
      <div
        className="absolute inset-0 rounded-2xl z-20 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,245,255,0.3), rgba(191,95,255,0.3)) border-box",
          border: "1px solid transparent",
          WebkitMask:
            "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "destination-out",
          maskComposite: "exclude",
        }}
      />

      {/* Image area */}
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian-2 to-obsidian-3">
        <img src="profile.png" alt="" />
        {/* Placeholder silhouette */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 opacity-40">
          {/* <div className="w-24 h-24 rounded-full border-2 border-dashed border-cyan-neon/40 flex items-center justify-center">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#00f5ff" strokeWidth="1.5">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div> */}
          {/* <span className="font-mono text-xs text-cyan-neon/40 tracking-widest">YOUR PHOTO</span> */}
        </div>

        {/* Bottom info bar */}
        <div
          className="absolute bottom-0 left-0 right-0 p-5"
          style={{
            background:
              "linear-gradient(to top, rgba(8,10,15,0.95) 0%, transparent 100%)",
            transform: "translateZ(20px)",
          }}
        >
          <p className="font-display font-bold text-white text-xl">Farruxjon Yusupjanov</p>
          <p className="font-mono text-xs text-cyan-neon mt-1">
            Full Stack Developer
          </p>
          {/* Mini social row */}
          <div className="flex gap-3 mt-3">
            {[
              ["GitHub", "https://github.com/Farruxjon-CODER"],
              ["LinkedIn", "https://www.linkedin.com/in/farrux-yusupjanov-260150373"],
              ["Telegram", "https://t.me/xamidovc_dev"],
            ].map(([s, href]) => (
              <a
                key={s}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[10px] text-slate-500 hover:text-cyan-neon transition-colors"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Floating badge */}
      <motion.div
        className="absolute -top-3 -right-3 glass rounded-xl px-3 py-2 z-30"
        style={{ transform: "translateZ(40px)" }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="font-mono text-xs text-cyan-neon">
          Open to work
        </span>
      </motion.div>
    </motion.div>
  );
}

/* ── Animated stat pill ── */
function StatPill({ number, label, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="glass rounded-xl p-4 flex flex-col gap-1 border border-white/[0.06] hover:border-cyan-neon/20 transition-colors group"
    >
      <span className="font-display font-bold text-2xl gradient-text group-hover:text-glow-cyan transition-all">
        {number}
      </span>
      <span className="font-body text-xs text-slate-500 leading-snug">{label}</span>
    </motion.div>
  );
}

/* ── Section reveal wrapper ── */
function Reveal({ children, delay = 0, direction = "up" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 40 : direction === "down" ? -40 : 0,
      x: direction === "left" ? 40 : direction === "right" ? -40 : 0,
    },
    visible: {
      opacity: 1, y: 0, x: 0,
      transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      {children}
    </motion.div>
  );
}

/* ── Main About Section ── */
export default function AboutSection() {
  const experiences = [
    {
      role: "Full Stack Developer",
      company: "Freelance",
      period: "2025 – Present",
      color: "#00f5ff",
    },
    {
      role: "Mobile Developer",
      company: "OFEDU English · Expo + NestJS",
      period: "2026 – Present",
      color: "#bf5fff",
    },
    {
      role: "Telegram Bot Developer",
      company: "Payments, AI agents, Mini Apps",
      period: "2025 – Present",
      color: "#00f5ff",
    },
    {
      role: "Frontend Developer",
      company: "IT Shaharcha",
      period: "2025",
      color: "#bf5fff",
    },
  ];

  return (
    <section
      id="about"
      className="relative py-32 bg-obsidian overflow-hidden"
    >
      {/* Subtle background accent */}
      <div
        className="absolute top-0 left-0 w-full h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(0,245,255,0.3), rgba(191,95,255,0.3), transparent)",
        }}
      />
      <div
        className="absolute -top-40 -left-40 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,245,255,0.05) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section label */}
        <Reveal>
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 max-w-[60px] bg-gradient-to-r from-cyan-neon to-transparent" />
            <span className="font-mono text-xs text-cyan-neon/60 tracking-[0.3em] uppercase">
              02. About Me
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/[0.06] to-transparent" />
          </div>
        </Reveal>

        {/* Split layout */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── LEFT: Tilt image card ── */}
          <Reveal direction="right" delay={0.1}>
            <div className="relative">
              <TiltCard />

              {/* Stats below card */}
              <div className="grid grid-cols-3 gap-3 mt-6">
                <StatPill number="1.5+" label="Years Experience" delay={0.2} />
                <StatPill number="30+" label="Repositories" delay={0.3} />
                <StatPill number="2000+" label="App Users" delay={0.4} />
              </div>
            </div>
          </Reveal>

          {/* ── RIGHT: Bio + Timeline ── */}
          <div className="flex flex-col gap-8">
            <Reveal delay={0.15}>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight">
                Crafting digital{" "}
                <span className="gradient-text">experiences</span>
                <br />
                that matter.
              </h2>
            </Reveal>

            <Reveal delay={0.22}>
              <p className="font-body text-slate-400 leading-relaxed text-[15px]">
                I'm a full-stack developer from Syrdarya, Uzbekistan. I build
                Telegram bots, payment systems, REST APIs and web apps with
                Vue, React, Node.js, C#/.NET and FastAPI — products that are fast,
                accessible and a genuine joy to use.
              </p>
            </Reveal>

            <Reveal delay={0.28}>
              <p className="font-body text-slate-400 leading-relaxed text-[15px]">
                I've shipped ExamPro, a Telegram Mini App with 2000+ users, and
                a Safe Exam Browser used by 100+ students. Now I'm building OFEDU
                English, an offline-first Android app for learning English, alongside
                AI agents, games and sites for local businesses. I believe the best interfaces are the ones you
                don't notice — they just{" "}
                <span className="text-cyan-neon/90 font-medium">feel right</span>.
              </p>
            </Reveal>

            {/* Experience timeline */}
            <Reveal delay={0.34}>
              <div className="space-y-1">
                <p className="font-mono text-xs text-slate-600 tracking-widest uppercase mb-4">
                  Experience
                </p>
                {experiences.map((exp, i) => (
                  <motion.div
                    key={i}
                    className="relative flex items-start gap-4 p-4 rounded-xl hover:bg-white/[0.03] transition-colors group cursor-default"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Timeline dot + line */}
                    <div className="flex flex-col items-center mt-1 shrink-0">
                      <div
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{
                          background: exp.color,
                          boxShadow: `0 0 8px ${exp.color}`,
                        }}
                      />
                      {i < experiences.length - 1 && (
                        <div
                          className="w-px h-8 mt-1"
                          style={{
                            background: `linear-gradient(to bottom, ${exp.color}40, transparent)`,
                          }}
                        />
                      )}
                    </div>

                    <div className="flex flex-col gap-0.5">
                      <p className="font-display font-semibold text-white text-sm group-hover:text-cyan-neon transition-colors">
                        {exp.role}
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="font-body text-xs text-slate-500">
                          {exp.company}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-slate-700" />
                        <span className="font-mono text-[11px] text-slate-600">
                          {exp.period}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Reveal>

            {/* CTA */}
            <Reveal delay={0.4}>
              <div className="flex items-center gap-4 pt-2">
                <motion.a
                  href="#contact"
                  className="px-6 py-3 rounded-lg font-display font-semibold text-sm text-obsidian relative overflow-hidden"
                  style={{ background: "linear-gradient(135deg, #00f5ff, #bf5fff)" }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  data-cursor
                >
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.35 }}
                  />
                  <span className="relative z-10">Get In Touch</span>
                </motion.a>
                <motion.a
                  href="#projects"
                  className="font-body text-sm text-slate-400 hover:text-cyan-neon transition-colors flex items-center gap-2"
                  whileHover={{ x: 4 }}
                  data-cursor
                >
                  See my work
                  <IconArrowRight size={16} stroke={2} className="text-cyan-neon" />
                </motion.a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}