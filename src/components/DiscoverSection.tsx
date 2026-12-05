"use client";

import { motion } from "framer-motion";
import { Flame, GlassWater, Sparkles } from "lucide-react";

const PILLARS = [
  {
    icon: Sparkles,
    title: "European Bistro Elegance",
    description:
      "Midnight-hued interiors, warm brass illumination, and plush emerald seating designed for unhurried evenings in Sangrur.",
  },
  {
    icon: Flame,
    title: "Multi-Cuisine Craft",
    description:
      "From stone-baked Italian pizzas and creamy pastas to charcoal-fired tandoori specialities and wok-tossed Oriental plates.",
  },
  {
    icon: GlassWater,
    title: "Curated Bar & Lounge",
    description:
      "Artisanal zero-proof botanicals, signature refreshers, and an atmospheric lounge experience tailored for celebrations.",
  },
];

export function DiscoverSection() {
  return (
    <section
      id="discover"
      className="relative py-24 sm:py-28 bg-[#090B0E] border-t border-[#D4AF37]/15 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Editorial Photo Collage */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 grid grid-cols-12 gap-4"
          >
            <div className="col-span-7 overflow-hidden rounded-2xl border border-[#D4AF37]/25">
              <img
                src="/images/hero-dining.jpg"
                alt="The Rocco Bistro & Bar emerald velvet dining room"
                loading="lazy"
                className="h-80 sm:h-96 w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4">
              <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/25 flex-1">
                <img
                  src="/images/interior-bar.jpg"
                  alt="The Rocco emerald marble cocktail bar lounge"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#0B3B2E]/35 p-5">
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#D4AF37]">
                  Patiala Road · Sangrur
                </p>
                <p className="mt-1.5 font-serif-luxury text-xl text-[#F5F2EB]">
                  Crafted for Memorable Evenings
                </p>
              </div>
            </div>
          </motion.div>

          {/* Story Content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="inline-block text-xs tracking-[0.28em] uppercase text-[#D4AF37]">
              Discover The Rocco
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold leading-tight text-[#F5F2EB]">
              MORE THAN A PLACE TO DINE.{" "}
              <span className="italic font-normal gold-gradient-text block sm:inline">
                A PLACE TO EXPERIENCE.
              </span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#B5AEA2]">
              Nestled on Patiala Road opposite Verka Milk Plant in Sangrur,{" "}
              <strong className="text-[#F3E3B4] font-medium">
                The Rocco Bistro &amp; Bar
              </strong>{" "}
              brings cosmopolitan European bistro hospitality together with Punjab&apos;s
              warmth for celebratory dining. Every detail — from our moody candlelight and
              emerald marble bar to the aroma of freshly blistered dough and charcoal
              tandoor — is composed to linger in memory.
            </p>

            <div className="grid grid-cols-1 gap-4 pt-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#101317]/80 p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#0B3B2E]/50 text-[#E8C97A]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-serif-luxury text-xl font-medium text-[#F5F2EB]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#9E988C]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
