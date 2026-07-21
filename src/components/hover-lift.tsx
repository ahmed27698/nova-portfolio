"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function HoverLift({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, mass: 0.6, damping: 18 }}
    >
      {children}
    </motion.div>
  );
}
