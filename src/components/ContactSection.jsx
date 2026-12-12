import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { IconArrowRight, IconCheck, IconRefresh, IconMapPin, IconMail, IconClock } from "@tabler/icons-react";

/* ── Floating label input ── */
function FloatingInput({
  id, label, type = "text", value, onChange, error, multiline = false,
}) {
  const [focused, setFocused] = useState(false);
  const filled = value.length > 0;
  const active = focused || filled;

  const inputClass = `
    input-field w-full rounded-xl px-4 pt-6 pb-2 font-body text-sm text-white
    bg-white/[0.04] border transition-all duration-300 resize-none
    ${error ? "border-red-500/50" : focused ? "border-cyan-neon/50" : "border-white/[0.08]"}
  `;

  return (
    <div className="relative">
      {/* Floating label */}
      <motion.label
        htmlFor={id}
        className="absolute left-4 pointer-events-none font-body z-10 origin-left"
        animate={{
          top: active ? "10px" : "50%",
          y: active ? "0%" : "-50%",
          scale: active ? 0.78 : 1,
          color: focused
            ? "#00f5ff"
            : active
            ? "rgba(148,163,184,0.8)"
            : "rgba(100,116,139,0.8)",
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        style={{ fontSize: "14px" }}
      >
        {label}
      </motion.label>

      {multiline ? (
        <textarea
          id={id}
          rows={5}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={inputClass}
          style={{ paddingTop: "28px" }}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={inputClass}
        />
      )}

      {/* Focus glow line */}
      <motion.div
        className="absolute bottom-0 left-4 right-4 h-px rounded-full"
        style={{ background: "linear-gradient(90deg, #00f5ff, #bf5fff)" }}
        animate={{ scaleX: focused ? 1 : 0, opacity: focused ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ originX: 0 }}
      />

      {/* Error */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-1.5 ml-1 font-mono text-[11px] text-red-400"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Submit button states ── */
const BUTTON_STATES = {
  idle: { label: "Send Message", icon: <IconArrowRight size={16} stroke={2} /> },
  loading: { label: "Sending...", icon: null },
  success: { label: "Message Sent!", icon: <IconCheck size={16} stroke={2} /> },
  error: { label: "Try Again", icon: <IconRefresh size={16} stroke={2} /> },
};

/* ── Info card ── */
function InfoCard({ icon, label, value, color, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center gap-4 p-4 glass rounded-xl border border-white/[0.06]
                 hover:border-cyan-neon/20 group transition-colors cursor-default"
      whileHover={{ x: 4 }}
      data-cursor
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0 transition-all duration-300"
        style={{
          background: `${color}15`,
          border: `1px solid ${color}25`,
        }}
      >
        {icon}
      </div>
      <div className="flex flex-col gap-0.5 min-w-0">
        <span className="font-mono text-[10px] text-slate-600 tracking-widest uppercase">
          {label}
        </span>
        <span className="font-body text-sm text-slate-300 group-hover:text-white transition-colors truncate">
          {value}
        </span>
      </div>
    </motion.div>
  );
}

/* ── Main section ── */
export default function ContactSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState("idle");
  const [botField, setBotField] = useState("");

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email";
    if (!form.message.trim()) e.message = "Message can't be empty";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setErrors({});
    setSubmitState("loading");
    try {
      const body = new URLSearchParams({
        "form-name": "contact",
        "bot-field": botField,
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim() || `Portfolio: new message from ${form.name.trim()}`,
        message: form.message.trim(),
      }).toString();
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSubmitState("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setSubmitState("error");
    }
    setTimeout(() => setSubmitState("idle"), 3500);
  };

  const btn = BUTTON_STATES[submitState];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-32 bg-obsidian-2 overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 neon-grid opacity-20" />
      <div
        className="absolute top-0 left-0 w-full h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(191,95,255,0.4), rgba(0,245,255,0.4), transparent)",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,245,255,0.04) 0%, rgba(191,95,255,0.03) 50%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-violet-neon" />
            <span className="font-mono text-xs text-violet-neon/60 tracking-[0.3em] uppercase">
              05. Contact
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-violet-neon" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Let's build something{" "}
            <span className="gradient-text">great.</span>
          </h2>
          <p className="font-body text-slate-400 max-w-lg mx-auto text-[15px] leading-relaxed">
            Have a project in mind, a role to fill, or just want to say hi?
            My inbox is always open — I typically reply within{" "}
            <span className="text-cyan-neon/80">24 hours</span>.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-5 gap-10 items-start">

          {/* ── LEFT: Info column ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            {/* Status badge */}
            <div className="glass rounded-2xl p-5 border border-white/[0.06]">
              <div className="flex items-center gap-3 mb-4">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-neon opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-neon" />
                </span>
                <span className="font-mono text-xs text-cyan-neon/80 tracking-widest uppercase">
                  Currently available
                </span>
              </div>
              <p className="font-body text-sm text-slate-400 leading-relaxed">
                Open to{" "}
                <span className="text-white font-medium">
                  freelance projects
                </span>{" "}
                and{" "}
                <span className="text-white font-medium">
                  full-time roles
                </span>{" "}
                in product, design engineering, or tech lead positions.
              </p>
            </div>

            {/* Contact info cards */}
            <InfoCard
              icon={<IconMapPin size={20} stroke={1.6} color="#00f5ff" />}
              label="Location"
              value="Uzbekistan, Syrdarya"
              color="#00f5ff"
              delay={0.15}
            />
            <InfoCard
              icon={<IconMail size={20} stroke={1.6} color="#bf5fff" />}
              label="Email"
              value="yusufjonovfarrux77@gmail.com"
              color="#bf5fff"
              delay={0.2}
            />
            <InfoCard
              icon={<IconClock size={20} stroke={1.6} color="#00f5ff" />}
              label="Response time"
              value="Within 24 hours"
              color="#00f5ff"
              delay={0.25}
            />

            {/* Preferred tools */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="glass rounded-xl p-4 border border-white/[0.06]"
            >
              <p className="font-mono text-[10px] text-slate-600 tracking-widest uppercase mb-3">
                Also reachable via
              </p>
              <div className="flex flex-wrap gap-2">
                {["LinkedIn", "Telegram", "GitHub", "Instagram"].map((s) => (
                  <motion.a
                    key={s}
                    href={
                      s === "LinkedIn"
                        ? "https://www.linkedin.com/in/farrux-yusupjanov-260150373"
                        : s === "Telegram"
                        ? "https://t.me/xamidovc_dev"
                        : s === "GitHub"
                        ? "https://github.com/Farruxjon-CODER"
                        : "https://www.instagram.com/xamidovc.dev"
                    }
                    className="font-mono text-[11px] px-3 py-1.5 rounded-full border border-white/[0.08]
                               text-slate-500 hover:text-cyan-neon hover:border-cyan-neon/30 transition-colors"
                    whileHover={{ scale: 1.05, y: -1 }}
                    data-cursor
                  >
                    {s}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-3xl p-6 md:p-8 border border-white/[0.06] relative overflow-hidden">
              {/* Corner glow */}
              <div
                className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(0,245,255,0.08) 0%, transparent 70%)",
                  filter: "blur(20px)",
                }}
              />

              <div className="relative z-10 flex flex-col gap-5">
                {/* Row: name + email */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <FloatingInput
                    id="name"
                    label="Your Name *"
                    value={form.name}
                    onChange={update("name")}
                    error={errors.name}
                  />
                  <FloatingInput
                    id="email"
                    label="Email Address *"
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    error={errors.email}
                  />
                </div>

                {/* Subject */}
                <FloatingInput
                  id="subject"
                  label="Subject (optional)"
                  value={form.subject}
                  onChange={update("subject")}
                />

                {/* Message */}
                <FloatingInput
                  id="message"
                  label="Your Message *"
                  multiline
                  value={form.message}
                  onChange={update("message")}
                  error={errors.message}
                />

                {/* Honeypot: hidden from people, bots fill it and get rejected */}
                <input
                  type="text"
                  name="bot-field"
                  value={botField}
                  onChange={(e) => setBotField(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                {/* Submit */}
                <motion.button
                  onClick={handleSubmit}
                  disabled={submitState === "loading" || submitState === "success"}
                  className="relative w-full py-4 rounded-xl font-display font-bold text-sm
                             overflow-hidden disabled:opacity-80 disabled:cursor-not-allowed"
                  style={{
                    background:
                      submitState === "success"
                        ? "linear-gradient(135deg, #10b981, #059669)"
                        : submitState === "error"
                        ? "linear-gradient(135deg, #ef4444, #dc2626)"
                        : "linear-gradient(135deg, #00f5ff, #bf5fff)",
                    color: "#080a0f",
                  }}
                  whileHover={
                    submitState === "idle" ? { scale: 1.02 } : {}
                  }
                  whileTap={
                    submitState === "idle" ? { scale: 0.98 } : {}
                  }
                  data-cursor
                >
                  {/* Shimmer on hover */}
                  {submitState === "idle" && (
                    <motion.div
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.4 }}
                    />
                  )}

                  {/* Loading spinner */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={submitState}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="relative z-10 flex items-center justify-center gap-2"
                    >
                      {submitState === "loading" ? (
                        <>
                          <motion.div
                            className="w-4 h-4 rounded-full border-2 border-obsidian/30 border-t-obsidian"
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 0.7,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          />
                          {btn.label}
                        </>
                      ) : (
                        <>
                          {btn.label}
                          {btn.icon && (
                            <motion.span
                              animate={
                                submitState === "idle"
                                  ? { x: [0, 4, 0] }
                                  : {}
                              }
                              transition={{
                                duration: 1.5,
                                repeat: Infinity,
                              }}
                            >
                              {btn.icon}
                            </motion.span>
                          )}
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </motion.button>

                {/* Fine print */}
                <p className="font-mono text-[11px] text-slate-600 text-center">
                  No spam, ever. Your info stays private.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}