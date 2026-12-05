"use client";

import { motion } from "framer-motion";
import { Plus, Sparkles } from "lucide-react";
import type { MenuItem } from "@/lib/types";
import { DietaryBadge, formatInrPrice } from "@/components/MenuSection";
import { DishImage } from "@/components/DishImage";

interface SpecialitiesSectionProps {
  items: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
}

const SIGNATURE_NAMES = [
  "La Margherita Pizza",
  "Kadhai Paneer Pizza",
  "Kung Pao Chicken",
  "Tandoori Murg",
  "Amritsari Choley",
  "Fish and Chips",
];

export function SpecialitiesSection({
  items,
  onAddToCart,
}: SpecialitiesSectionProps) {
  const signatures = SIGNATURE_NAMES.map((name) =>
    items.find((i) => i.name.toLowerCase() === name.toLowerCase())
  ).filter((item): item is MenuItem => Boolean(item));

  return (
    <section
      id="specialities"
      className="relative py-24 sm:py-28 bg-[#060708] border-t border-[#D4AF37]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs tracking-[0.26em] uppercase text-[#D4AF37]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>House Signatures</span>
          </div>
          <h2 className="mt-3 font-serif-luxury text-3xl sm:text-5xl font-semibold text-[#F5F2EB]">
            The Rocco{" "}
            <span className="italic font-normal gold-gradient-text">
              Specialities
            </span>
          </h2>
          <p className="mt-3 text-sm text-[#9E988C]">
            Signature plates from our published menu, celebrated across Sangrur. Confirm
            current availability and pricing directly with our kitchen.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {signatures.map((dish, idx) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group relative flex flex-col rounded-2xl border border-[#D4AF37]/20 bg-[#0E1115] overflow-hidden transition-all duration-300 hover:border-[#D4AF37]/60"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <DishImage
                  src={dish.image}
                  alt={dish.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1115] via-transparent to-black/25" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                  <span className="rounded-full border border-[#D4AF37]/40 bg-[#060708]/85 px-3 py-1 text-[10px] tracking-[0.18em] uppercase text-[#E8C97A] backdrop-blur-md">
                    {dish.categoryName}
                  </span>
                  <DietaryBadge dietary={dish.dietary} />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif-luxury text-2xl font-semibold text-[#F5F2EB]">
                    {dish.name}
                  </h3>
                  <span className="shrink-0 text-xs font-semibold text-[#E8C97A]">
                    {formatInrPrice(dish.price)}
                  </span>
                </div>
                <p className="mt-2.5 flex-1 text-xs sm:text-sm leading-relaxed text-[#9E988C]">
                  {dish.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <span
                    className={`text-[11px] font-medium ${
                      dish.available ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {dish.available ? "Available Today" : "Currently Unavailable"}
                  </span>
                  {dish.available && (
                    <button
                      type="button"
                      onClick={() => onAddToCart(dish)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3B2E]/60 border border-[#D4AF37]/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#F3E3B4] transition-all hover:bg-[#D4AF37] hover:text-[#060708]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add to Order</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
