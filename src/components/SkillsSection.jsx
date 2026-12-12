import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  IconBrandVue, IconBrandReact, IconBrandTypescript, IconBrandJavascript, IconBrandNextjs,
  IconBrandTailwind, IconBrandFramerMotion, IconBrandNodejs, IconBrandTelegram, IconCoffee,
  IconBrandPython, IconDatabase, IconBrandMongodb, IconBrandPrisma, IconApi, IconBrandFigma,
  IconPencil, IconComponents, IconBrandGit, IconBrandDocker, IconBrandCloudflare, IconCloud,
  IconBrandFirebase, IconBrandCSharp, IconBolt, IconBrandReactNative, IconServer2,
} from "@tabler/icons-react";

/* ── Skill data ── */
const CATEGORIES = ["All", "Frontend", "Backend", "Design", "DevOps"];

const SKILLS = [
  // Frontend
  { name: "Vue.js", category: "Frontend", level: 95, icon: IconBrandVue, color: "#42B883" },
  { name: "React", category: "Frontend", level: 75, icon: IconBrandReact, color: "#61DAFB" },
  { name: "TypeScript", category: "Frontend", level: 75, icon: IconBrandTypescript, color: "#3178C6" },
  { name: "JavaScript", category: "Frontend", level: 90, icon: IconBrandJavascript, color: "#F7DF1E" },
  { name: "Next.js", category: "Frontend", level: 70, icon: IconBrandNextjs, color: "#ffffff" },
  { name: "Tailwind CSS", category: "Frontend", level: 95, icon: IconBrandTailwind, color: "#06B6D4" },
  { name: "Framer Motion", category: "Frontend", level: 82, icon: IconBrandFramerMotion, color: "#FF0055" },
  { name: "React Native · Expo", category: "Frontend", level: 72, icon: IconBrandReactNative, color: "#61DAFB" },
  // Backend
  { name: "Node.js", category: "Backend", level: 88, icon: IconBrandNodejs, color: "#68A063" },
  { name: "NestJS", category: "Backend", level: 75, icon: IconServer2, color: "#E0234E" },
  { name: "Telegram Bots", category: "Backend", level: 90, icon: IconBrandTelegram, color: "#26A5E4" },
  { name: "C# · .NET", category: "Backend", level: 80, icon: IconBrandCSharp, color: "#9B4F96" },
  { name: "FastAPI", category: "Backend", level: 80, icon: IconBolt, color: "#009688" },
  { name: "Java · Spring Boot", category: "Backend", level: 70, icon: IconCoffee, color: "#ED8B00" },
  { name: "Python", category: "Backend", level: 70, icon: IconBrandPython, color: "#FFD43B" },
  { name: "PostgreSQL", category: "Backend", level: 85, icon: IconDatabase, color: "#4169E1" },
  { name: "MongoDB", category: "Backend", level: 75, icon: IconBrandMongodb, color: "#47A248" },
  { name: "Prisma", category: "Backend", level: 80, icon: IconBrandPrisma, color: "#5A67D8" },
  { name: "REST APIs", category: "Backend", level: 85, icon: IconApi, color: "#00f5ff" },
  // Design
  { name: "Figma", category: "Design", level: 90, icon: IconBrandFigma, color: "#F24E1E" },
  { name: "UI/UX Design", category: "Design", level: 85, icon: IconPencil, color: "#bf5fff" },
  { name: "Design Systems", category: "Design", level: 80, icon: IconComponents, color: "#FF7262" },
  // DevOps
  { name: "Git & GitHub", category: "DevOps", level: 95, icon: IconBrandGit, color: "#F05032" },
  { name: "Docker", category: "DevOps", level: 70, icon: IconBrandDocker, color: "#2496ED" },
  { name: "Cloudflare Workers", category: "DevOps", level: 75, icon: IconBrandCloudflare, color: "#F38020" },
  { name: "Netlify · Deploy", category: "DevOps", level: 90, icon: IconCloud, color: "#00C7B7" },
  { name: "Firebase", category: "DevOps", level: 75, icon: IconBrandFirebase, color: "#FFCA28" },
];

/* ── SVG ring progress ── */
function RingProgress({ level, color, size = 44 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const radius = (size - 6) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <svg ref={ref} width={size} height={size} className="shrink-0 -rotate-90">
      {/* Track */}
      <circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={3}
      />
      {/* Progress */}
      <motion.circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none" stroke={color} strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={
          inView
            ? { strokeDashoffset: circumference * (1 - level / 100) }
            : {}
        }
        transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        style={{ filter: `drop-shadow(0 0 4px ${color}80)` }}
      />
    </svg>
  );
}

/* ── Single skill card ── */
function SkillCard({ skill, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: 10 }}
      transition={{ duration: 0.45, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative glass rounded-2xl p-5 border border-white/[0.06] group overflow-hidden cursor-default"
      style={{
        borderColor: hovered ? `${skill.color}30` : undefined,
        transition: "border-color 0.3s ease",
      }}
      whileHover={{ y: -6, scale: 1.02 }}
      data-cursor
    >
      {/* Glow backdrop on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{
          background: hovered
            ? `radial-gradient(circle at 50% 50%, ${skill.color}14 0%, transparent 70%)`
            : "none",
          boxShadow: hovered
            ? `0 8px 32px ${skill.color}20, 0 0 0 1px ${skill.color}20`
            : "none",
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Corner accent line */}
      <motion.div
        className="absolute top-0 left-0 h-px"
        style={{ background: `linear-gradient(90deg, ${skill.color}, transparent)` }}
        animate={{ width: hovered ? "100%" : "0%" }}
        transition={{ duration: 0.35 }}
      />

      {/* Content */}
      <div className="relative z-10 flex items-center gap-4">
        {/* Icon with animated bg */}
        <motion.div
          className="relative w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
          style={{ background: `${skill.color}15` }}
          animate={{
            background: hovered ? `${skill.color}25` : `${skill.color}15`,
            boxShadow: hovered ? `0 0 16px ${skill.color}30` : "none",
          }}
          transition={{ duration: 0.25 }}
        >
          <skill.icon size={22} stroke={1.6} color={skill.color} />
        </motion.div>

        {/* Name + bar */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <p className="font-display font-semibold text-sm text-white truncate">
              {skill.name}
            </p>
            <motion.span
              className="font-mono text-xs ml-2 shrink-0"
              style={{ color: skill.color }}
              animate={{ opacity: hovered ? 1 : 0.5 }}
            >
              {skill.level}%
            </motion.span>
          </div>

          {/* Progress bar */}
          <div className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden">
            <BarProgress level={skill.level} color={skill.color} />
          </div>
        </div>

        {/* Ring — shown on hover */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.2 }}
              className="shrink-0"
            >
              <RingProgress level={skill.level} color={skill.color} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ── Animated bar (scroll-triggered) ── */
function BarProgress({ level, color }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="h-full rounded-full"
      style={{
        background: `linear-gradient(90deg, ${color}cc, ${color})`,
        boxShadow: `0 0 8px ${color}60`,
      }}
      initial={{ width: "0%" }}
      animate={inView ? { width: `${level}%` } : {}}
      transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

/* ── Category filter pill ── */
function FilterPill({ label, active, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      className="relative px-5 py-2 rounded-full font-mono text-xs tracking-wider uppercase transition-colors duration-200 overflow-hidden"
      style={{
        color: active ? "#080a0f" : "rgba(148,163,184,0.7)",
        background: active
          ? "linear-gradient(135deg, #00f5ff, #bf5fff)"
          : "rgba(255,255,255,0.04)",
        border: active ? "none" : "1px solid rgba(255,255,255,0.08)",
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      data-cursor
    >
      {!active && (
        <motion.div
          className="absolute inset-0 bg-white/[0.05]"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        />
      )}
      {label}
    </motion.button>
  );
}

/* ── Main section ── */
export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  const filtered =
    activeCategory === "All"
      ? SKILLS
      : SKILLS.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="relative py-32 bg-obsidian-2 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 neon-grid opacity-30" />

      {/* Glow blobs */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(191,95,255,0.05) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-neon" />
            <span className="font-mono text-xs text-cyan-neon/60 tracking-[0.3em] uppercase">
              03. Skills
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-neon" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Tools of the{" "}
            <span className="gradient-text">trade.</span>
          </h2>
          <p className="font-body text-slate-400 max-w-xl mx-auto text-[15px]">
            A curated stack I've honed across{" "}
            <span className="text-cyan-neon/80">1+ years</span> of shipping
            real products — from pixel-perfect UIs to scalable backends.
          </p>
        </motion.div>

        {/* Category filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {CATEGORIES.map((cat) => (
            <FilterPill
              key={cat}
              label={cat}
              active={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
            />
          ))}
        </motion.div>

        {/* Skills grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom marquee strip */}
        <div className="mt-20 overflow-hidden">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
            <span className="font-mono text-[10px] text-slate-600 tracking-widest uppercase shrink-0">
              Also familiar with
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
          </div>
          <MarqueeRow
            items={[
              "Express", "Telegraf", "grammY", "Pinia", "Vue Router",
              "Vite", "Gemini API", "Payme", "Click", "JWT",
              "Swagger", "Nginx", "WPF", "SignalR", "PWA",
              "SQLite", "Drizzle", "TanStack Query", "Zustand", "Web Push", "i18n",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

/* ── Infinite marquee ── */
function MarqueeRow({ items }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden">
      <div
        className="absolute left-0 top-0 w-20 h-full z-10 pointer-events-none"
        style={{ background: "linear-gradient(90deg, #0d1117, transparent)" }}
      />
      <div
        className="absolute right-0 top-0 w-20 h-full z-10 pointer-events-none"
        style={{ background: "linear-gradient(-90deg, #0d1117, transparent)" }}
      />
      <motion.div
        className="flex gap-3 w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-mono text-xs text-slate-600 border border-white/[0.06] px-4 py-2 rounded-full whitespace-nowrap hover:text-cyan-neon hover:border-cyan-neon/20 transition-colors"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}