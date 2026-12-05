"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, QrCode, ShoppingBag, X, Phone } from "lucide-react";
import { RESTAURANT_INFO } from "@/lib/restaurant-info";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: "3D Showcase", href: "#showcase" },
  { label: "Menu", href: "#menu" },
  { label: "Discover", href: "#discover" },
  { label: "Specialities", href: "#specialities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Reserve", href: "#reserve" },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "luxury-glass border-b border-[#D4AF37]/20 py-3"
          : "bg-gradient-to-b from-[#060708]/90 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#hero" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#0B3B2E]/40 transition-colors group-hover:border-[#D4AF37]">
            <span className="font-serif-luxury text-lg font-semibold text-[#E8C97A]">
              R
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif-luxury text-lg sm:text-xl font-semibold tracking-[0.14em] text-[#F5F2EB] uppercase">
              The Rocco
            </span>
            <span className="text-[10px] tracking-[0.28em] text-[#D4AF37] uppercase">
              Bistro &amp; Bar · Sangrur
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-[0.16em] uppercase text-[#F5F2EB]/80 transition-colors hover:text-[#E8C97A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/qr"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#0B3B2E]/40 px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#E8C97A] transition-all hover:border-[#D4AF37] hover:bg-[#0B3B2E]/70"
          >
            <QrCode className="h-3.5 w-3.5" />
            <span>QR Menu</span>
          </Link>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open order enquiry cart"
            className="relative inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#101317] px-3.5 py-2 text-xs font-medium text-[#F3E3B4] transition-all hover:border-[#D4AF37] hover:bg-[#181C22]"
          >
            <ShoppingBag className="h-4 w-4 text-[#D4AF37]" />
            <span className="hidden sm:inline tracking-wider uppercase text-[11px]">
              Order
            </span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[11px] font-bold text-[#060708]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex lg:hidden items-center justify-center rounded-full border border-[#D4AF37]/30 p-2 text-[#F5F2EB]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden luxury-glass border-t border-[#D4AF37]/20 px-6 py-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2.5 text-xs tracking-[0.14em] uppercase text-[#F5F2EB]/90 hover:border-[#D4AF37]/40 hover:text-[#E8C97A]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10">
            <Link
              href="/qr"
              onClick={() => setMobileOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0B3B2E] border border-[#D4AF37]/40 px-4 py-2.5 text-xs tracking-widest uppercase text-[#F3E3B4]"
            >
              <QrCode className="h-4 w-4" />
              QR Table Menu
            </Link>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 px-4 py-2.5 text-xs tracking-widest uppercase text-[#E8C97A]"
            >
              <Phone className="h-3.5 w-3.5" />
              Call
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
