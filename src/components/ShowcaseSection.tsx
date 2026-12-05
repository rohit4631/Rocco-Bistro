"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, Sparkles, ArrowRight } from "lucide-react";
import type { ShowcaseModelKey } from "@/components/three/CulinaryShowcase3D";

const CulinaryShowcase3D = dynamic(
  () =>
    import("@/components/three/CulinaryShowcase3D").then(
      (m) => m.CulinaryShowcase3D
    ),
  { ssr: false }
);

interface ShowcaseItem {
  key: ShowcaseModelKey;
  title: string;
  category: string;
  chefNote: string;
  description: string;
  image: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    key: "pizza",
    title: "La Margherita & Kadhai Paneer",
    category: "Stone-Baked Artisanal Pizza",
    chefNote: "Chef's Recommendation",
    description:
      "Hand-stretched dough fermented for 24 hours, blistered in high heat with San Marzano tomatoes, buffalo mozzarella, or smoky Punjabi kadhai paneer.",
    image: "/images/dish-margherita.jpg",
  },
  {
    key: "tandoori",
    title: "Tandoori Murg",
    category: "Charcoal Clay-Oven Speciality",
    chefNote: "Signature Flame-Roasted",
    description:
      "Overnight-marinated in hung curd, Kashmiri chili, and roasted spices, finished over glowing charcoal embers for unmistakable depth.",
    image: "/images/dish-tandoori-murg.jpg",
  },
  {
    key: "pasta",
    title: "Wild Mushroom & Herb Penne",
    category: "European Bistro Pasta",
    chefNote: "Velvet Cream Reduction",
    description:
      "Al dente pasta folded into a silky parmesan and garlic cream sauce with sautéed mushrooms, cracked pepper, and fresh basil.",
    image: "/images/dish-pasta.jpg",
  },
  {
    key: "beverage",
    title: "Emerald Botanical Cooler",
    category: "Zero-Proof Craft Bar",
    chefNote: "Barman's Craft",
    description:
      "Muddled garden cucumber, aromatic rosemary, pressed lime, and sparkling tonic served in crystal coupe glassware.",
    image: "/images/dish-mocktail.jpg",
  },
];

export function ShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const active = SHOWCASE_ITEMS[activeIndex];

  return (
    <section
      id="showcase"
      className="relative py-24 sm:py-28 bg-[#080A0C] border-t border-[#D4AF37]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.26em] uppercase text-[#D4AF37]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Interactive 3D Culinary Showcase</span>
            </div>
            <h2 className="mt-3 font-serif-luxury text-3xl sm:text-5xl font-semibold text-[#F5F2EB]">
              Crafted for the{" "}
              <span className="italic font-normal gold-gradient-text">
                Senses
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            className="self-start md:self-auto inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#101317] px-4 py-2 text-xs tracking-[0.16em] uppercase text-[#E8C97A] hover:border-[#D4AF37]"
          >
            {autoRotate ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Pause 3D Rotation</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>Resume 3D Rotation</span>
              </>
            )}
          </button>
        </div>

        {/* Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {SHOWCASE_ITEMS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left rounded-xl border p-4 transition-all ${
                  isActive
                    ? "border-[#D4AF37] bg-[#0B3B2E]/40 shadow-[0_0_25px_-8px_rgba(212,175,55,0.4)]"
                    : "border-white/10 bg-[#101317]/70 hover:border-[#D4AF37]/40"
                }`}
              >
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#D4AF37]">
                  0{idx + 1} · {item.category}
                </p>
                <p className="mt-1.5 font-serif-luxury text-lg sm:text-xl font-medium text-[#F5F2EB]">
                  {item.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive 3D Stage + High-Res Editorial Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <CulinaryShowcase3D model={active.key} autoRotate={autoRotate} />
          </div>

          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.key}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
                className="rounded-2xl border border-[#D4AF37]/20 bg-[#101317] overflow-hidden"
              >
                <div className="relative h-60 sm:h-72 w-full overflow-hidden">
                  <img
                    src={active.image}
                    alt={active.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101317] via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full border border-[#D4AF37]/40 bg-[#060708]/80 px-3.5 py-1 text-[10px] tracking-[0.2em] uppercase text-[#E8C97A] backdrop-blur-md">
                    {active.chefNote}
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  <p className="text-xs tracking-[0.22em] uppercase text-[#D4AF37]">
                    {active.category}
                  </p>
                  <h3 className="mt-2 font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#F5F2EB]">
                    {active.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#B5AEA2]">
                    {active.description}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="text-xs text-[#9E988C]">
                      Prepared fresh to order · Confirm live price on menu
                    </span>
                    <a
                      href="#menu"
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#E8C97A] hover:text-[#F3E3B4]"
                    >
                      <span>View on Menu</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
