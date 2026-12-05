"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDownRight, MapPin, Sparkles, UtensilsCrossed } from "lucide-react";
import { RESTAURANT_INFO } from "@/lib/restaurant-info";

const Hero3DScene = dynamic(
  () => import("@/components/three/Hero3DScene").then((m) => m.Hero3DScene),
  { ssr: false }
);

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#060708] pt-24 pb-16"
    >
      {/* Background Cinematic Food & Dining Photography (LCP priority) */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-dining.jpg"
          alt="The Rocco Bistro & Bar luxury evening dining room in Sangrur"
          fetchPriority="high"
          className="h-full w-full object-cover object-center scale-[1.03] opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060708] via-[#060708]/82 to-[#060708]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060708] via-transparent to-[#060708]/75" />
      </div>

      {/* 3D WebGL Floating Crest & Culinary Elements */}
      <Hero3DScene />

      {/* Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/35 bg-[#0B3B2E]/55 px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#E8C97A]" />
            <span className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#F3E3B4]">
              Sangrur&apos;s Premier Bistro &amp; Bar
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-serif-luxury text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.04] tracking-tight text-[#F5F2EB]"
          >
            AN EXPERIENCE{" "}
            <span className="block italic font-normal gold-gradient-text">
              BEYOND THE ORDINARY.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#D8D2C7]/90"
          >
            Discover exceptional flavours, beautiful ambience and unforgettable moments at{" "}
            <span className="text-[#F3E3B4] font-medium">{RESTAURANT_INFO.name}</span>.
          </motion.p>

          {/* Primary CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <a
              href="#menu"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E8C97A] to-[#C89E28] px-7 py-3.5 text-xs font-bold tracking-[0.2em] uppercase text-[#060708] shadow-[0_10px_35px_-10px_rgba(212,175,55,0.65)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <UtensilsCrossed className="h-4 w-4" />
              <span>Explore Our Menu</span>
            </a>

            <a
              href="#discover"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#0B3B2E]/45 px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#F3E3B4] backdrop-blur-md transition-all hover:border-[#D4AF37] hover:bg-[#0B3B2E]/75"
            >
              <span>Discover Rocco</span>
              <ArrowDownRight className="h-4 w-4 text-[#D4AF37]" />
            </a>

            <a
              href="#location"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#F5F2EB] backdrop-blur-md transition-all hover:border-[#D4AF37]/50 hover:text-[#E8C97A]"
            >
              <MapPin className="h-4 w-4 text-[#D4AF37]" />
              <span>Find Our Location</span>
            </a>
          </motion.div>

          {/* Verified Quick Info Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-[#D4AF37]/20 pt-6 max-w-2xl"
          >
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#D4AF37]">
                Location
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#E7E2D8]">
                {RESTAURANT_INFO.shortAddress}
              </p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#D4AF37]">
                Dining Hours
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#E7E2D8]">
                {RESTAURANT_INFO.hours} · Daily
              </p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#D4AF37]">
                Reservations
              </p>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="mt-1 inline-block text-xs sm:text-sm text-[#F3E3B4] hover:underline"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
