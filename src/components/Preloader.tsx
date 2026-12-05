"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060708] pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="h-14 w-14 rounded-full border border-[#D4AF37]/50 flex items-center justify-center">
              <span className="font-serif-luxury text-2xl tracking-[0.2em] text-[#E8C97A]">
                R
              </span>
            </div>
            <p className="font-serif-luxury text-xl tracking-[0.35em] uppercase text-[#F3E3B4]">
              The Rocco
            </p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="h-px w-32 origin-left bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
            />
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#9E988C]">
              Sangrur · Punjab
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
