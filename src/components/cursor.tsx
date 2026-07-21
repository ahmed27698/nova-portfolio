"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const dotSpring = { stiffness: 900, mass: 0.15, damping: 40 };
const ringSpring = { stiffness: 220, mass: 0.6, damping: 22 };

function isInteractive(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    target.closest("a, button, [role='button'], input, textarea")
  );
}

export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const dotX = useSpring(x, dotSpring);
  const dotY = useSpring(y, dotSpring);
  const ringX = useSpring(x, ringSpring);
  const ringY = useSpring(y, ringSpring);

  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    document.body.classList.add("custom-cursor-active");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      if (isInteractive(e.target)) setHovering(true);
    };
    const out = (e: MouseEvent) => {
      if (isInteractive(e.target)) setHovering(false);
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
    };
  }, [x, y]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="cursor-dot pointer-events-none fixed left-0 top-0 z-[100] -ml-1 -mt-1 hidden h-2 w-2 rounded-full bg-accent"
        style={{ x: dotX, y: dotY }}
        animate={{ scale: hovering ? 0 : 1 }}
        transition={{ type: "spring", stiffness: 500, mass: 0.2, damping: 25 }}
      />
      <motion.div
        aria-hidden="true"
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[100] -ml-[18px] -mt-[18px] hidden h-9 w-9 rounded-full border-2 border-accent"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hovering ? 1.6 : 1,
          opacity: hovering ? 1 : 0.5,
        }}
        transition={{ type: "spring", stiffness: 300, mass: 0.5, damping: 20 }}
      />
    </>
  );
}
