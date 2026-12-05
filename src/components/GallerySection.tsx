"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X, Camera } from "lucide-react";

interface GalleryItem {
  id: string;
  title: string;
  category: "Interiors" | "Culinary" | "Ambience";
  src: string;
  caption: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "The Emerald Dining Salon",
    category: "Interiors",
    src: "/images/hero-dining.jpg",
    caption: "Plush emerald velvet banquettes, dark marble tables, and warm brass pendant lighting.",
  },
  {
    id: "gal-2",
    title: "The Marble Cocktail Lounge",
    category: "Ambience",
    src: "/images/interior-bar.jpg",
    caption: "Backlit amber shelves and emerald stone counter crafted for evening conversations.",
  },
  {
    id: "gal-3",
    title: "Wood-Fired La Margherita",
    category: "Culinary",
    src: "/images/dish-margherita.jpg",
    caption: "San Marzano tomato, bubbling buffalo mozzarella, and fresh basil on dark slate.",
  },
  {
    id: "gal-4",
    title: "Charcoal Tandoori Murg",
    category: "Culinary",
    src: "/images/dish-tandoori-murg.jpg",
    caption: "Smoky clay-oven roast plated with mint-emerald chutney and pickled shallots.",
  },
  {
    id: "gal-5",
    title: "Kadhai Paneer Fusion Pizza",
    category: "Culinary",
    src: "/images/dish-kadhai-paneer-pizza.jpg",
    caption: "Spiced cottage cheese and charred bell peppers over blistered artisanal crust.",
  },
  {
    id: "gal-6",
    title: "Golden Fish & Chips",
    category: "Culinary",
    src: "/images/dish-fish-chips.jpg",
    caption: "Crisp battered fillet served with house herb tartar sauce and charred lemon.",
  },
  {
    id: "gal-7",
    title: "Cast-Iron Bistro Sizzler",
    category: "Culinary",
    src: "/images/dish-sizzler.jpg",
    caption: "Aromatic sizzling platter brought tableside with grilled vegetables and pepper jus.",
  },
  {
    id: "gal-8",
    title: "Botanical Zero-Proof Craft",
    category: "Ambience",
    src: "/images/dish-mocktail.jpg",
    caption: "Handcrafted emerald botanicals and citrus spritzers in cut-crystal glassware.",
  },
];

export function GallerySection() {
  const [filter, setFilter] = useState<"All" | "Interiors" | "Culinary" | "Ambience">("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visible =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === filter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight")
        setLightboxIdx((i) => (i === null ? null : (i + 1) % visible.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + visible.length) % visible.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, visible.length]);

  const activePhoto = lightboxIdx !== null ? visible[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      className="relative py-24 sm:py-28 bg-[#090B0E] border-t border-[#D4AF37]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.26em] uppercase text-[#D4AF37]">
              <Camera className="h-3.5 w-3.5" />
              <span>Visual Portfolio</span>
            </div>
            <h2 className="mt-3 font-serif-luxury text-3xl sm:text-5xl font-semibold text-[#F5F2EB]">
              Ambience &amp;{" "}
              <span className="italic font-normal gold-gradient-text">
                Presentation
              </span>
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-2">
            {(["All", "Interiors", "Culinary", "Ambience"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setFilter(tab);
                  setLightboxIdx(null);
                }}
                className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-wider transition-all ${
                  filter === tab
                    ? "border-[#D4AF37] bg-[#D4AF37] text-[#060708] font-semibold"
                    : "border-white/15 bg-[#101317] text-[#B5AEA2] hover:border-[#D4AF37]/40"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visible.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#101317] text-left focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060708]/90 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <div className="absolute top-3 right-3 rounded-full bg-black/55 p-2 text-[#E8C97A] opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="h-3.5 w-3.5" />
              </div>
              <div className="absolute bottom-3 left-4 right-4">
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#D4AF37]">
                  {item.category}
                </p>
                <p className="mt-0.5 font-serif-luxury text-lg text-[#F5F2EB]">
                  {item.title}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#0B0D10]"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 rounded-full bg-black/70 p-2 text-[#F5F2EB] hover:bg-[#D4AF37] hover:text-[#060708]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-black">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  className="h-full w-full object-contain"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (i) => (i === null ? 0 : (i - 1 + visible.length) % visible.length)
                    )
                  }
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/70 p-2.5 text-[#F3E3B4] hover:bg-[#D4AF37] hover:text-[#060708]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((i) => (i === null ? 0 : (i + 1) % visible.length))
                  }
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/70 p-2.5 text-[#F3E3B4] hover:bg-[#D4AF37] hover:text-[#060708]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/10 px-6 py-4">
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#D4AF37]">
                    {activePhoto.category}
                  </p>
                  <h3 className="font-serif-luxury text-2xl text-[#F5F2EB]">
                    {activePhoto.title}
                  </h3>
                  <p className="text-xs text-[#9E988C] mt-0.5">
                    {activePhoto.caption}
                  </p>
                </div>
                <span className="text-xs font-mono text-[#9E988C]">
                  {(lightboxIdx ?? 0) + 1} / {visible.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
