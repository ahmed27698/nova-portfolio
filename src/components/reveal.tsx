"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: {
          type: "spring",
          stiffness: 140,
          mass: 1,
          damping: 20,
          delay: delay / 1000,
        },
      }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -80px 0px" }}
    >
      {children}
    </motion.div>
  );
}
