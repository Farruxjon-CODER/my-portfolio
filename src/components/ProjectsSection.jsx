import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  IconBallFootball, IconBarbell, IconBook2, IconBriefcase, IconBuildingSkyscraper, IconCreditCard, IconDeviceGamepad2, IconDeviceWatch, IconForms, IconLanguage, IconChefHat, IconRobot, IconToolsKitchen2,
  IconArrowUpRight, IconArrowRight, IconBrandGithub, IconLock, IconSchool, IconShieldLock,
} from "@tabler/icons-react";

/* ── Project data ── */
const GH = "https://github.com/Farruxjon-CODER";

const PROJECTS = [
  {
    id: 13,
    title: "ExamPro",
    image: "/projects/exampro.webp",
    subtitle: "History Learning Telegram Mini App",
    icon: IconSchool,
    description:
      "A Telegram Mini App for learning history, built end to end: client app, backend and admin panel. Subjects, grades, topics and question banks; free tests with paid PDF/Word guides and a manual payment approval flow.",
    tags: ["Vue 3", "FastAPI", "PostgreSQL", "Docker", "Nginx"],
    color: "#00f5ff",
    accent: "#bf5fff",
    featured: true,
    links: {},
    metrics: [
      { val: "2000+", label: "Users" },
      { val: "3", label: "Apps in one" },
      { val: "2026", label: "Shipped" },
    ],
  },
  {
    id: 14,
    title: "Safe Exam Browser",
    image: "/projects/seb.webp",
    subtitle: "Secure Online Exam Platform for Windows",
    icon: IconShieldLock,
    description:
      "A Windows kiosk app that locks the PC during online exams: blocks system keys and Task Manager, watches ~60 forbidden apps, proctors through the camera on-device, and ships with a SignalR admin panel over LAN and an Inno Setup installer.",
    tags: ["C#", ".NET 8", "WPF", "WebView2", "SignalR"],
    color: "#bf5fff",
    accent: "#00f5ff",
    featured: true,
    links: {},
    metrics: [
      { val: "100+", label: "Users" },
      { val: "4-layer", label: "Security" },
      { val: "LAN", label: "Admin panel" },
    ],
  },
  {
    id: 15,
    title: "OFEDU English",
    image: "/projects/ofedu.webp",
    subtitle: "CEFR English Learning App for Android",
    icon: IconLanguage,
    description:
      "An English course app built on CEFR levels (A1–B1): grammar, reading, listening, speaking and writing lessons with a vocabulary trainer and 1v1 battles. Offline-first: the phone keeps its own SQLite database and syncs with a NestJS API; lesson audio is generated once and served from object storage. Comes with an admin panel and is being prepared for Google Play.",
    tags: ["Expo", "React Native", "NestJS", "PostgreSQL", "Prisma", "TypeScript"],
    color: "#00f5ff",
    accent: "#bf5fff",
    featured: true,
    links: {},
    metrics: [
      { val: "A1–B1", label: "CEFR levels" },
      { val: "5", label: "Skills" },
      { val: "Offline", label: "SQLite + sync" },
    ],
  },
  {
    id: 1,
    title: "EduPay",
    image: "/projects/edupay.webp",
    subtitle: "Tuition Payment Bot + Admin Dashboard",
    icon: IconCreditCard,
    description:
      "A complete payment system for an education center: a Telegram bot where students find their courses by phone number and pay tuition via Payme / Click, plus a Next.js admin panel for students, groups, debtors and revenue charts. Both apps share one PostgreSQL database through Prisma.",
    tags: ["TypeScript", "Telegraf", "Next.js", "Prisma", "PostgreSQL"],
    color: "#00f5ff",
    accent: "#bf5fff",
    featured: true,
    links: { github: `${GH}/payment_bot-AdminDashboard` },
    metrics: [
      { val: "2 apps", label: "One database" },
      { val: "Payme", label: "& Click" },
      { val: "100%", label: "TypeScript" },
    ],
  },
  {
    id: 2,
    title: "O‘yinlar Markazi",
    image: "/projects/games.webp",
    subtitle: "13 Offline Browser Games · PWA",
    icon: IconDeviceGamepad2,
    description:
      "A collection of 13 browser games — Ball Sort, racing, Sudoku, checkers, 2048 and more — that work offline and install on Android as an app. Plain JavaScript with no libraries, wrapped in a “liquid glass” UI.",
    tags: ["JavaScript", "PWA", "Canvas", "CSS3", "Service Worker"],
    color: "#bf5fff",
    accent: "#00f5ff",
    featured: true,
    links: { demo: "https://game-ball-sort.netlify.app", github: `${GH}/ball-sort-game` },
    metrics: [
      { val: "13", label: "Games" },
      { val: "100%", label: "Offline" },
      { val: "0", label: "Libraries" },
    ],
  },
  {
    id: 17,
    title: "Nuri: Sarguzasht",
    image: "/projects/nuri.webp",
    subtitle: "2D Pixel-Art Platformer · Unity · Android & Windows",
    icon: IconDeviceGamepad2,
    description:
      "An original 2D platformer built in Unity 6 with C#: 6 levels, 5 enemy types (some can't be stomped), lava, saw blades, falling icicles and timed platforms. Double jump, wall jump and dash; on-screen touch controls on Android. All pixel art and sound are generated in code, and the build tests itself across every level.",
    tags: ["C#", "Unity 6", "URP 2D", "Android", "Pixel Art"],
    color: "#bf5fff",
    accent: "#00f5ff",
    featured: true,
    links: {
      demo: "https://github.com/Farruxjon-CODER/nuri-platformer/releases/latest",
      demoLabel: "Download",
      github: `${GH}/nuri-platformer`,
    },
    metrics: [
      { val: "6", label: "Levels" },
      { val: "5", label: "Enemy types" },
      { val: "APK", label: "& Windows" },
    ],
  },
  {
    id: 3,
    title: "Shaxsiy AI Agent",
    image: "/projects/agent.webp",
    subtitle: "Personal AI Assistant on Telegram",
    icon: IconRobot,
    description:
      "A personal AI agent in Telegram running on Cloudflare Workers with Google Gemini. Remembers things, keeps tasks and notes, sends reminders, checks weather and exchange rates, searches the web and understands photos, PDFs and voice messages.",
    tags: ["JavaScript", "Cloudflare Workers", "Gemini AI", "Telegram API"],
    color: "#00f5ff",
    accent: "#bf5fff",
    links: { github: `${GH}/shaxsiy-ai-agent` },
    metrics: [
      { val: "24/7", label: "Always on" },
      { val: "$0", label: "Hosting" },
      { val: "Voice", label: "Photo · PDF" },
    ],
  },
  {
    id: 4,
    title: "Osonish API",
    image: "/projects/osonish.webp",
    subtitle: "Job Portal Backend",
    icon: IconBriefcase,
    description:
      "REST API for a job search platform in Uzbekistan: JWT auth with roles, resumes, vacancies with advanced filtered search, applications with status tracking and Swagger docs.",
    tags: ["Java 17", "Spring Boot", "PostgreSQL", "Docker", "JWT"],
    color: "#FF9900",
    accent: "#00f5ff",
    links: { github: `${GH}/osonish-backend-new` },
  },
  {
    id: 5,
    title: "IELTS Vocabulary",
    image: "/projects/ielts.webp",
    subtitle: "Learning App for a Language Center",
    icon: IconBook2,
    description:
      "~900 Oxford 3000 words by CEFR level with flashcards, quizzes, spaced review, progress charts and a gamified coin leaderboard.",
    tags: ["Vue 3", "TypeScript", "Tailwind", "Firebase", "PWA"],
    color: "#42B883",
    accent: "#00f5ff",
    links: { demo: "https://javlonbeksielts.netlify.app", github: `${GH}/Javlonbek-s-Vocabulary-App` },
  },
  {
    id: 6,
    title: "Barokat",
    image: "/projects/barokat.webp",
    subtitle: "Restaurant Website · uz / ru / en",
    icon: IconToolsKitchen2,
    description:
      "A one-page site for a national cuisine restaurant in Syrdarya with a full menu and prices in three languages, generated by a small Python build script.",
    tags: ["HTML", "CSS", "Python", "i18n"],
    color: "#F24E1E",
    accent: "#bf5fff",
    links: { demo: "https://barokat-milliy-taomlari.netlify.app", github: `${GH}/barokat-site` },
  },
  {
    id: 16,
    title: "Mirandi Restaurant",
    image: "/projects/mirandi.webp",
    subtitle: "Restaurant & Choyxona Website · uz / ru / en",
    icon: IconChefHat,
    description:
      "A one-page site for a family restaurant and modern choyxona in Tashkent: a menu of 40 dishes in 6 categories with photos and prices, banquet halls, delivery and table booking, in three languages.",
    tags: ["HTML", "CSS", "JavaScript", "i18n"],
    color: "#F24E1E",
    accent: "#bf5fff",
    links: { demo: "https://mirandi-restaurant.netlify.app", github: `${GH}/mirandi-restaurant` },
  },
  {
    id: 7,
    title: "Savolxona",
    image: "/projects/savolxona.webp",
    subtitle: "Survey Landing + Google Forms",
    icon: IconForms,
    description:
      "A multilingual, responsive feedback landing page. The form is built in Vue, while answers go straight to Google Forms — no backend needed.",
    tags: ["Vue 3", "Vite", "Google Forms"],
    color: "#bf5fff",
    accent: "#00f5ff",
    links: { demo: "https://savolxona.netlify.app", github: `${GH}/Savolxona-VueJs-GoogleForms` },
  },
  {
    id: 8,
    title: "Sport Hub",
    image: "/projects/sporthub.webp",
    subtitle: "Sports News & Results",
    icon: IconBallFootball,
    description:
      "Pick a league and the whole page re-themes with its colors, news, fixtures and standings. 8 leagues including UPL and UFC, all driven by one config object.",
    tags: ["JavaScript", "Bootstrap", "HTML", "CSS"],
    color: "#68A063",
    accent: "#00f5ff",
    links: { demo: "https://sporthubuz.netlify.app", github: `${GH}/SportHUB` },
  },
  {
    id: 9,
    title: "Aqlli Soat",
    image: "/projects/smartsoat.webp",
    subtitle: "Clock, Weather & Reminders",
    icon: IconDeviceWatch,
    description:
      "A live clock, weather and world time zones, plus reminders that arrive as push notifications even when the tab is closed: a service worker and a Netlify scheduled function deliver them.",
    tags: ["JavaScript", "Service Worker", "Web Push", "Netlify Functions"],
    color: "#00f5ff",
    accent: "#bf5fff",
    links: { demo: "https://smartsoat.netlify.app" },
  },
  {
    id: 10,
    title: "Contractor-X",
    image: "/projects/contractor.webp",
    subtitle: "Construction Company Website",
    icon: IconBuildingSkyscraper,
    description:
      "A multi-page website for a construction company with Vue Router, Pinia and Ant Design Vue, built at IT Shaharcha.",
    tags: ["Vue 3", "Vue Router", "Pinia", "Ant Design"],
    color: "#42B883",
    accent: "#bf5fff",
    links: { github: `${GH}/IT-Shaharcha_Contractor-X` },
  },
  {
    id: 11,
    title: "Sportova+",
    image: "/projects/sportova.webp",
    subtitle: "Sports Equipment Store",
    icon: IconBarbell,
    description:
      "A landing and catalog page for an online sports equipment store: wall bars, dumbbells, kettlebells and more.",
    tags: ["HTML", "CSS"],
    color: "#F24E1E",
    accent: "#00f5ff",
    links: { github: `${GH}/Sportova-` },
  },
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
function ProjectImage({ title, color, accent, icon: Icon, image }) {
  if (image) {
    return (
      <div
        className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border"
        style={{ borderColor: `${color}25`, background: `${color}08` }}
      >
        <img
          src={image}
          alt={`${title} screenshot`}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: `linear-gradient(to top, rgba(8,10,15,0.35), transparent 40%)` }}
        />
      </div>
    );
  }
  return (
    <div
      className="relative w-full aspect-[16/10] rounded-xl overflow-hidden"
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
          className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{
            background: `${color}20`,
            border: `1px solid ${color}30`,
          }}
        >
          <Icon size={34} stroke={1.5} color={color} />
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
          <ProjectImage title={project.title} color={project.color} accent={project.accent} icon={project.icon} image={project.image} />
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
          {!project.links.demo && !project.links.github && (
            <span className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs text-slate-400 border border-white/10">
              <IconLock size={15} stroke={1.8} /> Private · production project
            </span>
          )}
          {project.links.demo && (
          <motion.a
            href={project.links.demo}
            target="_blank"
            rel="noreferrer"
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
            <span className="relative z-10 flex items-center gap-1.5">
              <IconArrowUpRight size={16} stroke={2} /> {project.links.demoLabel ?? "Live Demo"}
            </span>
          </motion.a>
          )}
          {project.links.github && (
          <motion.a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-display font-semibold text-sm text-slate-300 border border-white/10 hover:border-white/20 hover:text-white transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            data-cursor
          >
            <IconBrandGithub size={16} stroke={1.8} /> GitHub
          </motion.a>
          )}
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
        <ProjectImage title={project.title} color={project.color} accent={project.accent} icon={project.icon} image={project.image} />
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
          {project.links.demo ? (
            <motion.a
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg font-mono text-[11px] font-medium transition-colors"
              style={{ color: project.color, background: `${project.color}10` }}
              whileHover={{ background: `${project.color}20` }}
              data-cursor
            >
              <IconArrowUpRight size={13} stroke={2} /> {project.links.demoLabel ?? "Demo"}
            </motion.a>
          ) : null}
          {project.links.github ? (
            <motion.a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg font-mono text-[11px] text-slate-500 hover:text-white border border-white/[0.06] hover:border-white/20 transition-colors"
              data-cursor
            >
              <IconBrandGithub size={13} stroke={1.8} /> Code
            </motion.a>
          ) : (
            <span className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg font-mono text-[11px] text-slate-600 border border-white/[0.04]">
              <IconLock size={13} stroke={1.8} /> Private
            </span>
          )}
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
              Real products I've shipped — Telegram bots, payment systems,
              web apps, games and APIs.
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
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-5">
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
            href="https://github.com/Farruxjon-CODER?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-slate-500 hover:text-cyan-neon transition-colors group"
            whileHover={{ x: 4 }}
            data-cursor
          >
            View all projects on GitHub
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="inline-flex"
            >
              <IconArrowRight size={16} stroke={1.8} />
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}