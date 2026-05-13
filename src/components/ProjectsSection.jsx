import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

/* ── Project data ── */
const PROJECTS = [
//   {
//     id: 1,
//     title: "NovaDash",
//     subtitle: "SaaS Analytics Platform",
//     description:
//       "A real-time analytics dashboard for SaaS businesses. Features multi-tenant architecture, live WebSocket updates, and an AI-powered insights engine that surfaces anomalies automatically.",
//     tags: ["React", "Node.js", "PostgreSQL", "WebSockets", "AWS"],
//     color: "#00f5ff",
//     accent: "#bf5fff",
//     featured: true,
//     links: { demo: "#", github: "#" },
//     metrics: [
//       { val: "2.4s", label: "Load time" },
//       { val: "99.9%", label: "Uptime" },
//       { val: "50k+", label: "Users" },
//     ],
//   },
//   {
//     id: 2,
//     title: "Morphix UI",
//     subtitle: "Design System & Component Library",
//     description:
//       "An open-source React component library built with Radix UI primitives and Tailwind. Includes 80+ accessible components, dark/light theming, and full Storybook documentation.",
//     tags: ["React", "TypeScript", "Radix UI", "Tailwind", "Storybook"],
//     color: "#bf5fff",
//     accent: "#00f5ff",
//     featured: true,
//     links: { demo: "#", github: "#" },
//     metrics: [
//       { val: "80+", label: "Components" },
//       { val: "4.9★", label: "Rating" },
//       { val: "1.2k", label: "GitHub stars" },
//     ],
//   },
//   {
//     id: 3,
//     title: "Aether",
//     subtitle: "AI Writing Assistant",
//     description:
//       "A GPT-4 powered writing tool with real-time collaboration, version history, and smart autocomplete. Built with Next.js App Router and Tiptap editor.",
//     tags: ["Next.js", "OpenAI", "Tiptap", "Supabase", "Vercel"],
//     color: "#00f5ff",
//     accent: "#bf5fff",
//     featured: false,
//     links: { demo: "#", github: "#" },
//     metrics: [
//       { val: "10k+", label: "Documents" },
//       { val: "~1ms", label: "Latency" },
//       { val: "4.8★", label: "Rating" },
//     ],
//   },
//   {
//     id: 4,
//     title: "TrailMap",
//     subtitle: "Outdoor Adventure App",
//     description:
//       "A mobile-first PWA for hiking trail discovery with offline maps, GPX tracking, and community trip reports. Uses MapLibre GL for buttery-smooth map rendering.",
//     tags: ["React", "MapLibre", "PWA", "IndexedDB", "Python"],
//     color: "#68A063",
//     accent: "#00f5ff",
//     featured: false,
//     links: { demo: "#", github: "#" },
//     metrics: [
//       { val: "5k+", label: "Trails" },
//       { val: "100%", label: "Offline" },
//       { val: "4.7★", label: "Rating" },
//     ],
//   },
//   {
//     id: 5,
//     title: "Kōdo",
//     subtitle: "Dev Productivity CLI Tool",
//     description:
//       "A Rust-based CLI that auto-generates boilerplate, manages dotfiles, and integrates with GitHub to scaffold entire project structures from a single command.",
//     tags: ["Rust", "CLI", "GitHub API", "Shell"],
//     color: "#FF9900",
//     accent: "#bf5fff",
//     featured: false,
//     links: { demo: "#", github: "#" },
//     metrics: [
//       { val: "< 5ms", label: "Startup" },
//       { val: "800+", label: "Downloads/day" },
//       { val: "MIT", label: "License" },
//     ],
//   },
//   {
//     id: 6,
//     title: "Luminary",
//     subtitle: "Event Management Platform",
//     description:
//       "End-to-end event ticketing and management platform with Stripe payments, QR code check-in, and real-time attendee analytics. Handles 10k+ concurrent users.",
//     tags: ["Next.js", "Stripe", "Redis", "PostgreSQL", "Docker"],
//     color: "#F24E1E",
//     accent: "#00f5ff",
//     featured: false,
//     links: { demo: "#", github: "#" },
//     metrics: [
//       { val: "10k+", label: "Concurrent" },
//       { val: "< 2s", label: "Check-in" },
//       { val: "99.8%", label: "Uptime" },
//     ],
//   },
];

/* ── Tech tag pill ── */
function TagPill({ label, color }) {
  return (
    <span
      className="font-mono text-[11px] px-2.5 py-1 rounded-full border transition-colors duration-200"
      style={{
        color: color,
        borderColor: `${color}30`,
        background: `${color}10`,
      }}
    >
      {label}
    </span>
  );
}

/* ── Image placeholder ── */
function ProjectImage({ title, color, accent }) {
  return (
    <div
      className="relative w-full aspect-[16/9] rounded-xl overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${color}10, ${accent}10)` }}
    >
      {/* Grid lines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(${color}15 1px, transparent 1px),
            linear-gradient(90deg, ${color}15 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px",
        }}
      />
      {/* Center label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
          style={{
            background: `${color}20`,
            border: `1px solid ${color}30`,
          }}
        >
          🖼️
        </div>
        <span
          className="font-mono text-xs tracking-widest opacity-40"
          style={{ color }}
        >
          {title.toUpperCase()}
        </span>
      </div>
      {/* Corner dots */}
      {["top-2 left-2", "top-2 right-2", "bottom-2 left-2", "bottom-2 right-2"].map(
        (pos) => (
          <div
            key={pos}
            className={`absolute ${pos} w-1.5 h-1.5 rounded-full`}
            style={{ background: color, opacity: 0.4 }}
          />
        )
      )}
    </div>
  );
}

/* ── Featured project card (large) ── */
function FeaturedCard({ project, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={`grid lg:grid-cols-2 gap-8 items-center glass rounded-3xl p-6 md:p-8 border border-white/[0.06] overflow-hidden relative group`}
      style={{
        borderColor: hovered ? `${project.color}25` : undefined,
        transition: "border-color 0.4s ease",
      }}
    >
      {/* Hover glow */}
      <motion.div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        animate={{
          boxShadow: hovered
            ? `0 0 60px ${project.color}12, inset 0 0 60px ${project.color}05`
            : "none",
        }}
        transition={{ duration: 0.4 }}
      />

      {/* Top accent line */}
      <motion.div
        className="absolute top-0 left-0 h-[2px] rounded-full"
        style={{ background: `linear-gradient(90deg, ${project.color}, ${project.accent})` }}
        animate={{ width: hovered ? "100%" : "30%" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Image — left or right depending on index */}
      <div className={isEven ? "order-1" : "lg:order-2"}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.35 }}
        >
          <ProjectImage title={project.title} color={project.color} accent={project.accent} />
        </motion.div>
      </div>

      {/* Content */}
      <div className={`flex flex-col gap-5 ${isEven ? "order-2" : "lg:order-1"}`}>
        {/* Label */}
        <div className="flex items-center gap-2">
          <span
            className="font-mono text-[11px] tracking-widest uppercase"
            style={{ color: project.color }}
          >
            Featured Project
          </span>
          <div className="h-px flex-1 max-w-[40px]"
            style={{ background: `linear-gradient(90deg, ${project.color}60, transparent)` }}
          />
        </div>

        <div>
          <h3 className="font-display font-bold text-2xl md:text-3xl text-white mb-1">
            {project.title}
          </h3>
          <p className="font-mono text-xs" style={{ color: project.color }}>
            {project.subtitle}
          </p>
        </div>

        <p className="font-body text-sm text-slate-400 leading-relaxed">
          {project.description}
        </p>

        {/* Metrics */}
        <div className="flex gap-4">
          {project.metrics.map(({ val, label }) => (
            <div key={label} className="flex flex-col">
              <span className="font-display font-bold text-lg text-white">{val}</span>
              <span className="font-mono text-[10px] text-slate-600 uppercase tracking-wider">{label}</span>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <TagPill key={tag} label={tag} color={project.color} />
          ))}
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3 pt-1">
          <motion.a
            href={project.links.demo}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-display font-semibold text-sm text-obsidian relative overflow-hidden"
            style={{ background: `linear-gradient(135deg, ${project.color}, ${project.accent})` }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            data-cursor
          >
            <motion.div
              className="absolute inset-0 bg-white/20"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.35 }}
            />
            <span className="relative z-10">↗ Live Demo</span>
          </motion.a>
          <motion.a
            href={project.links.github}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-display font-semibold text-sm text-slate-300 border border-white/10 hover:border-white/20 hover:text-white transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            data-cursor
          >
            ⌥ GitHub
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Small project card ── */
function SmallCard({ project, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="flex flex-col glass rounded-2xl overflow-hidden border border-white/[0.06] group relative"
      style={{
        borderColor: hovered ? `${project.color}25` : undefined,
        transition: "border-color 0.3s ease",
      }}
      whileHover={{ y: -8 }}
      data-cursor
    >
      {/* Top line accent */}
      <motion.div
        className="absolute top-0 left-0 h-[2px] z-10"
        style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
        animate={{ width: hovered ? "100%" : "0%" }}
        transition={{ duration: 0.4 }}
      />

      {/* Glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-2xl"
        animate={{
          boxShadow: hovered ? `0 20px 60px ${project.color}15` : "none",
        }}
        transition={{ duration: 0.35 }}
      />

      {/* Image */}
      <div className="p-4 pb-0">
        <ProjectImage title={project.title} color={project.color} accent={project.accent} />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 p-5 flex-1">
        <div>
          <h3 className="font-display font-bold text-lg text-white group-hover:text-white transition-colors">
            {project.title}
          </h3>
          <p className="font-mono text-[11px] mt-0.5" style={{ color: project.color }}>
            {project.subtitle}
          </p>
        </div>

        <p className="font-body text-xs text-slate-500 leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <TagPill key={tag} label={tag} color={project.color} />
          ))}
          {project.tags.length > 3 && (
            <span className="font-mono text-[11px] text-slate-600 px-2 py-1">
              +{project.tags.length - 3}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center gap-2 pt-1 border-t border-white/[0.04]">
          <motion.a
            href={project.links.demo}
            className="flex-1 text-center py-2 rounded-lg font-mono text-[11px] font-medium transition-colors"
            style={{ color: project.color, background: `${project.color}10` }}
            whileHover={{ background: `${project.color}20` }}
            data-cursor
          >
            ↗ Demo
          </motion.a>
          <motion.a
            href={project.links.github}
            className="flex-1 text-center py-2 rounded-lg font-mono text-[11px] text-slate-500 hover:text-white border border-white/[0.06] hover:border-white/20 transition-colors"
            data-cursor
          >
            ⌥ Code
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Main section ── */
export default function ProjectsSection() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-32 bg-obsidian overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,245,255,0.04) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-5">
            <div className="h-px w-12 bg-gradient-to-r from-cyan-neon to-transparent" />
            <span className="font-mono text-xs text-cyan-neon/60 tracking-[0.3em] uppercase">
              04. Projects
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight">
              Things I've{" "}
              <span className="gradient-text">built.</span>
            </h2>
            <p className="font-body text-slate-500 text-sm max-w-xs md:text-right leading-relaxed">
              A selection of projects that showcase my range — from design
              systems to AI tools to developer utilities.
            </p>
          </div>
        </motion.div>

        {/* Featured projects */}
        <div className="flex flex-col gap-6 mb-12">
          {featured.map((project, i) => (
            <FeaturedCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Other projects grid */}
        <div className="mb-10">
          <motion.p
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="font-mono text-xs text-slate-600 tracking-widest uppercase mb-6"
          >
            Other noteworthy work
          </motion.p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {rest.map((project, i) => (
              <SmallCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <motion.a
            href="#"
            className="inline-flex items-center gap-2 font-mono text-sm text-slate-500 hover:text-cyan-neon transition-colors group"
            whileHover={{ x: 4 }}
            data-cursor
          >
            View all projects on GitHub
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}