"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, Plus, Minus, Sparkles, Star, Utensils } from "lucide-react";
import type { CartItem, MenuCategory, MenuItem } from "@/lib/types";
import { DishImage } from "@/components/DishImage";

interface MenuSectionProps {
  categories: MenuCategory[];
  items: MenuItem[];
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

export function formatInrPrice(price: number | null): string {
  if (price === null) return "Confirm Price";
  return `₹${price.toLocaleString("en-IN")}`;
}

export function DietaryBadge({ dietary }: { dietary: "veg" | "non-veg" }) {
  const isVeg = dietary === "veg";
  return (
    <span
      title={isVeg ? "Vegetarian" : "Non-Vegetarian"}
      className={`inline-flex h-4 w-4 items-center justify-center rounded-[3px] border ${
        isVeg ? "border-emerald-500" : "border-rose-500"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isVeg ? "bg-emerald-500" : "bg-rose-500"
        }`}
      />
    </span>
  );
}

export function MenuSection({
  categories,
  items,
  cart,
  onAddToCart,
  onUpdateQuantity,
}: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [dietaryFilter, setDietaryFilter] = useState<"all" | "veg" | "non-veg">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyFeatured, setOnlyFeatured] = useState(false);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedCategory !== "all" && item.categoryId !== selectedCategory) {
        return false;
      }
      if (dietaryFilter !== "all" && item.dietary !== dietaryFilter) {
        return false;
      }
      if (onlyFeatured && !item.featured && !item.bestseller) {
        return false;
      }
      if (q) {
        const match =
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.categoryName.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [items, selectedCategory, dietaryFilter, onlyFeatured, searchQuery]);

  const getQty = (id: string) =>
    cart.find((c) => c.menuItem.id === id)?.quantity ?? 0;

  return (
    <section
      id="menu"
      className="relative py-24 sm:py-28 bg-[#060708] border-t border-[#D4AF37]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.26em] uppercase text-[#D4AF37]">
              <Utensils className="h-3.5 w-3.5" />
              <span>Curated Culinary Offerings</span>
            </div>
            <h2 className="mt-3 font-serif-luxury text-3xl sm:text-5xl font-semibold text-[#F5F2EB]">
              The Digital{" "}
              <span className="italic font-normal gold-gradient-text">Menu</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[#9E988C]">
              Explore our complete kitchen and mocktail bar selection. Add dishes to your
              order enquiry cart to submit directly to our team or confirm live pricing.
            </p>
          </div>

          {/* Search & Dietary Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9E988C]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes, flavours..."
                aria-label="Search menu items"
                className="w-full rounded-full border border-[#D4AF37]/25 bg-[#101317] pl-10 pr-4 py-2.5 text-xs text-[#F5F2EB] placeholder:text-[#9E988C] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div className="inline-flex rounded-full border border-white/10 bg-[#101317] p-1">
              {(["all", "veg", "non-veg"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setDietaryFilter(type)}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider transition-colors ${
                    dietaryFilter === type
                      ? "bg-[#D4AF37] text-[#060708]"
                      : "text-[#B5AEA2] hover:text-[#F5F2EB]"
                  }`}
                >
                  {type === "all" ? "All" : type === "veg" ? "Veg" : "Non-Veg"}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setOnlyFeatured((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11px] font-medium uppercase tracking-wider transition-colors ${
                onlyFeatured
                  ? "border-[#D4AF37] bg-[#0B3B2E]/60 text-[#F3E3B4]"
                  : "border-white/10 bg-[#101317] text-[#B5AEA2] hover:border-[#D4AF37]/40"
              }`}
            >
              <Star className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>Featured</span>
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-thin">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all ${
              selectedCategory === "all"
                ? "border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-[#E8C97A] text-[#060708] font-semibold"
                : "border-white/10 bg-[#101317] text-[#B5AEA2] hover:border-[#D4AF37]/40 hover:text-[#F5F2EB]"
            }`}
          >
            All Categories ({items.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all ${
                selectedCategory === cat.id
                  ? "border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-[#E8C97A] text-[#060708] font-semibold"
                  : "border-white/10 bg-[#101317] text-[#B5AEA2] hover:border-[#D4AF37]/40 hover:text-[#F5F2EB]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#101317] p-12 text-center">
            <p className="font-serif-luxury text-2xl text-[#F5F2EB]">
              No matching dishes found
            </p>
            <p className="mt-2 text-sm text-[#9E988C]">
              Try clearing your search filter or selecting another category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const qty = getQty(item.id);
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35 }}
                  className={`group flex flex-col rounded-2xl border bg-[#101317] overflow-hidden transition-all duration-300 ${
                    item.available
                      ? "border-white/10 hover:border-[#D4AF37]/45 hover:-translate-y-0.5"
                      : "border-white/5 opacity-65"
                  }`}
                >
                  <div className="relative h-52 w-full overflow-hidden bg-[#0B0D10]">
                    <DishImage
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101317] via-transparent to-black/30" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {item.bestseller && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#060708]">
                            <Sparkles className="h-2.5 w-2.5" />
                            Bestseller
                          </span>
                        )}
                        {item.featured && !item.bestseller && (
                          <span className="rounded-full border border-[#D4AF37]/50 bg-[#060708]/80 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#E8C97A]">
                            Chef&apos;s Pick
                          </span>
                        )}
                      </div>

                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider backdrop-blur-md ${
                          item.available
                            ? "bg-[#0B3B2E]/85 text-emerald-300 border border-emerald-500/30"
                            : "bg-rose-950/85 text-rose-300 border border-rose-500/30"
                        }`}
                      >
                        {item.available ? "Available" : "Unavailable"}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <DietaryBadge dietary={item.dietary} />
                        <span className="text-[10px] tracking-[0.18em] uppercase text-[#D4AF37]">
                          {item.categoryName}
                        </span>
                      </div>
                      <span
                        className={`text-sm font-semibold ${
                          item.price !== null ? "text-[#F3E3B4]" : "text-[#9E988C] text-xs"
                        }`}
                      >
                        {formatInrPrice(item.price)}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-serif-luxury text-xl font-semibold text-[#F5F2EB]">
                      {item.name}
                    </h3>
                    <p className="mt-2 flex-1 text-xs sm:text-sm leading-relaxed text-[#9E988C]">
                      {item.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="text-[11px] text-[#9E988C]">
                        {item.price !== null
                          ? "Current INR Price"
                          : "Confirm price at restaurant"}
                      </span>

                      {!item.available ? (
                        <span className="text-xs font-medium text-rose-400">
                          Sold Out
                        </span>
                      ) : qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onAddToCart(item)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#0B3B2E]/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#F3E3B4] transition-all hover:bg-[#D4AF37] hover:text-[#060708]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37] bg-[#0B3B2E]/60 px-2 py-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-black/40 text-[#F3E3B4] hover:bg-[#D4AF37] hover:text-[#060708]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-5 text-center text-xs font-bold text-[#F3E3B4]">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-black/40 text-[#F3E3B4] hover:bg-[#D4AF37] hover:text-[#060708]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
