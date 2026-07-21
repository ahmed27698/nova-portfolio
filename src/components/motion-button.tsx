"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function MotionButton({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.span
      className={`inline-block ${className}`}
      whileHover={{ y: -3, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, mass: 0.5, damping: 15 }}
    >
      {children}
    </motion.span>
  );
}
