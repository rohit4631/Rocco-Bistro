"use client";

import { useState } from "react";
import type { CartItem, MenuCategory, MenuItem } from "@/lib/types";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { MenuSection } from "@/components/MenuSection";
import { DiscoverSection } from "@/components/DiscoverSection";
import { SpecialitiesSection } from "@/components/SpecialitiesSection";
import { GallerySection } from "@/components/GallerySection";
import { LocationSection } from "@/components/LocationSection";
import { ExperienceFormsSection } from "@/components/ExperienceFormsSection";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";

interface HomePortalProps {
  initialCategories: MenuCategory[];
  initialItems: MenuItem[];
}

export function HomePortal({ initialCategories, initialItems }: HomePortalProps) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const cartCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  function addToCart(item: MenuItem) {
    if (!item.available) return;
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItem.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.menuItem.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });
  }

  function updateQuantity(itemId: string, delta: number) {
    setCart((prev) =>
      prev
        .map((c) =>
          c.menuItem.id === itemId ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0)
    );
  }

  return (
    <div className="min-h-screen bg-[#060708] text-[#F5F2EB]">
      <Preloader />
      <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        <HeroSection />
        <ShowcaseSection />
        <MenuSection
          categories={initialCategories}
          items={initialItems}
          cart={cart}
          onAddToCart={addToCart}
          onUpdateQuantity={updateQuantity}
        />
        <DiscoverSection />
        <SpecialitiesSection items={initialItems} onAddToCart={addToCart} />
        <GallerySection />
        <LocationSection />
        <ExperienceFormsSection />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}
