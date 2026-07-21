"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

export default function WhatsappButton() {
  return (
    <motion.a
      href={siteConfig.contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg"
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 350, mass: 0.5, damping: 15 }}
    >
      <span className="motion-safe:animate-ping absolute inset-0 rounded-full bg-[#25D366] opacity-75" />
      <svg
        viewBox="0 0 32 32"
        className="relative h-7 w-7 fill-white"
        aria-hidden="true"
      >
        <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.386.7 4.607 1.902 6.47L4 29l7.72-1.86A11.94 11.94 0 0 0 16 27c6.627 0 12-5.373 12-12S22.628 3 16.001 3Zm0 21.6c-1.86 0-3.6-.5-5.1-1.37l-.366-.213-4.582 1.104 1.128-4.463-.24-.383A9.55 9.55 0 0 1 5.4 15C5.4 9.146 10.146 4.4 16.001 4.4 21.854 4.4 26.6 9.146 26.6 15S21.854 24.6 16.001 24.6Zm5.29-7.17c-.29-.146-1.716-.847-1.982-.944-.266-.097-.46-.146-.654.146-.194.291-.75.944-.92 1.137-.17.194-.34.218-.63.073-.29-.146-1.224-.451-2.332-1.44-.862-.769-1.444-1.718-1.613-2.01-.169-.29-.018-.448.127-.593.13-.13.29-.34.435-.51.145-.17.194-.291.29-.485.097-.194.048-.364-.024-.51-.073-.146-.654-1.578-.897-2.161-.236-.567-.477-.49-.654-.5-.169-.008-.363-.01-.557-.01-.194 0-.51.073-.777.364-.266.291-1.017.995-1.017 2.427s1.041 2.816 1.187 3.01c.145.194 2.05 3.13 4.967 4.39.694.3 1.235.479 1.657.613.696.221 1.33.19 1.831.115.559-.083 1.716-.702 1.958-1.38.242-.678.242-1.259.17-1.38-.073-.122-.266-.194-.556-.34Z" />
      </svg>
    </motion.a>
  );
}
