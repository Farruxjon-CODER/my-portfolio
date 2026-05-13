import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const trailX = useMotionValue(-100);
  const trailY = useMotionValue(-100);
  const isHovering = useRef(false);
  const trailRef = useRef(null);
  const dotRef = useRef(null);

  const springConfig = { damping: 28, stiffness: 280, mass: 0.5 };
  const trailXSpring = useSpring(trailX, springConfig);
  const trailYSpring = useSpring(trailY, springConfig);

  useEffect(() => {
    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      trailX.set(e.clientX);
      trailY.set(e.clientY);
    };

    const handleEnter = () => {
      isHovering.current = true;
      if (trailRef.current) {
        trailRef.current.style.width = "48px";
        trailRef.current.style.height = "48px";
        trailRef.current.style.borderColor = "#bf5fff";
        trailRef.current.style.boxShadow = "0 0 20px rgba(191,95,255,0.4)";
      }
      if (dotRef.current) dotRef.current.style.opacity = "0";
    };

    const handleLeave = () => {
      isHovering.current = false;
      if (trailRef.current) {
        trailRef.current.style.width = "32px";
        trailRef.current.style.height = "32px";
        trailRef.current.style.borderColor = "#00f5ff";
        trailRef.current.style.boxShadow = "0 0 10px rgba(0,245,255,0.3)";
      }
      if (dotRef.current) dotRef.current.style.opacity = "1";
    };

    window.addEventListener("mousemove", move);
    const interactives = document.querySelectorAll(
      "a, button, [data-cursor]"
    );
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", handleEnter);
      el.addEventListener("mouseleave", handleLeave);
    });

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <motion.div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9997] pointer-events-none rounded-full bg-cyan-neon"
        style={{
          width: 6,
          height: 6,
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          transition: "opacity 0.2s",
        }}
      />
      {/* Ring */}
      <motion.div
        ref={trailRef}
        className="fixed top-0 left-0 z-[9996] pointer-events-none rounded-full border border-cyan-neon"
        style={{
          width: 32,
          height: 32,
          x: trailXSpring,
          y: trailYSpring,
          translateX: "-50%",
          translateY: "-50%",
          boxShadow: "0 0 10px rgba(0,245,255,0.3)",
          transition: "width 0.2s, height 0.2s, border-color 0.2s, box-shadow 0.2s",
        }}
      />
    </>
  );
}