import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-[900] transition-all duration-500 ${
          scrolled
            ? "glass border-b border-white/[0.06] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">

          {/* Logo */}
          <motion.a
            href="#home"
            className="relative flex items-center gap-2 group"
            whileHover={{ scale: 1.02 }}
            data-cursor
          >
            {/* Animated logo mark */}
            <div className="relative w-9 h-9">
              <motion.div
                className="absolute inset-0 rounded-lg"
                style={{
                  background: "linear-gradient(135deg, #00f5ff, #bf5fff)",
                }}
                animate={{ rotate: [0, 90, 180, 270, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-[2px] rounded-[6px] bg-obsidian flex items-center justify-center">
                <span className="font-display font-bold text-sm gradient-text">FY</span>
              </div>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-white text-sm tracking-wide">
                Farruxjon Yusupjanov
              </span>
              <span className="font-mono text-[10px] text-cyan-neon/60 tracking-[0.2em]">
                PORTFOLIO
              </span>
            </div>
          </motion.a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => setActive(link.label)}
                className="relative px-4 py-2 group"
                whileHover={{ scale: 1.02 }}
                data-cursor
              >
                <span
                  className={`font-body text-sm font-medium transition-colors duration-300 ${
                    active === link.label
                      ? "text-cyan-neon"
                      : "text-slate-400 group-hover:text-white"
                  }`}
                >
                  {link.label}
                </span>
                {/* Active / hover underline */}
                <motion.div
                  className="absolute bottom-0 left-4 right-4 h-px"
                  style={{
                    background: "linear-gradient(90deg, #00f5ff, #bf5fff)",
                    originX: 0,
                  }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: active === link.label ? 1 : 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.25 }}
                />
              </motion.a>
            ))}

            {/* CTA button */}
            <motion.a
              href="#contact"
              className="ml-4 px-5 py-2 rounded-lg font-display font-semibold text-sm text-obsidian relative overflow-hidden"
              style={{ background: "linear-gradient(135deg, #00f5ff, #bf5fff)" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              data-cursor
            >
              <motion.div
                className="absolute inset-0 bg-white/25"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.35 }}
              />
              <span className="relative z-10">Let's Talk</span>
            </motion.a>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-2 group"
            onClick={() => setMenuOpen((v) => !v)}
            data-cursor
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="block h-px bg-slate-400 group-hover:bg-cyan-neon transition-colors"
                animate={{
                  width: i === 1 ? (menuOpen ? "100%" : "60%") : "100%",
                  rotate:
                    menuOpen
                      ? i === 0 ? 45 : i === 2 ? -45 : 0
                      : 0,
                  y:
                    menuOpen
                      ? i === 0 ? 6 : i === 2 ? -6 : 0
                      : 0,
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
                style={{ width: 24 }}
                transition={{ duration: 0.25 }}
              />
            ))}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, y: 0, backdropFilter: "blur(24px)" }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-[64px] left-4 right-4 z-[899] glass rounded-2xl border border-white/[0.08] p-6 md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => { setActive(link.label); setMenuOpen(false); }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/[0.05] transition-colors group"
                  data-cursor
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-neon/40 group-hover:bg-cyan-neon transition-colors" />
                  <span className="font-body text-slate-300 group-hover:text-white transition-colors">
                    {link.label}
                  </span>
                </motion.a>
              ))}
              <div className="mt-2 pt-4 border-t border-white/[0.06]">
                
                <a href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="block text-center py-3 rounded-xl font-display font-semibold text-sm text-obsidian"
                  style={{ background: "linear-gradient(135deg, #00f5ff, #bf5fff)" }}
                >
                  Let's Talk
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}