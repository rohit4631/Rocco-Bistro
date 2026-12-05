import Link from "next/link";
import { Lock, QrCode, MapPin, Phone, Clock } from "lucide-react";
import { RESTAURANT_INFO } from "@/lib/restaurant-info";

export function Footer() {
  return (
    <footer className="border-t border-[#D4AF37]/20 bg-[#050607] text-[#9E988C]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#0B3B2E]/40">
                <span className="font-serif-luxury text-lg font-semibold text-[#E8C97A]">
                  R
                </span>
              </div>
              <div>
                <p className="font-serif-luxury text-xl font-semibold tracking-[0.14em] text-[#F5F2EB] uppercase">
                  {RESTAURANT_INFO.name}
                </p>
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#D4AF37]">
                  Sangrur · Punjab · India
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed max-w-sm">
              An Experience Beyond The Ordinary. Luxury European bistro aesthetics paired
              with Italian, North Indian, Tandoori, and Oriental culinary craft.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-xs">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E8C97A]">
              Visit &amp; Contact
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[#D4AF37] mt-0.5" />
              <span>{RESTAURANT_INFO.address}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
              <a href={RESTAURANT_INFO.phoneHref} className="hover:text-[#F3E3B4]">
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-[#D4AF37]" />
              <span>{RESTAURANT_INFO.hours} · Daily</span>
            </p>
          </div>

          <div className="md:col-span-3 space-y-3 text-xs">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E8C97A]">
              Digital Portals
            </p>
            <div className="flex flex-col gap-2.5">
              <Link
                href="/qr"
                className="inline-flex items-center gap-2 text-[#F5F2EB] hover:text-[#E8C97A]"
              >
                <QrCode className="h-4 w-4 text-[#D4AF37]" />
                <span>Smart QR Table Menu</span>
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 text-[#F5F2EB] hover:text-[#E8C97A]"
              >
                <Lock className="h-4 w-4 text-[#D4AF37]" />
                <span>Owner Admin Dashboard</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px]">
          <p>
            © {new Date().getFullYear()} {RESTAURANT_INFO.name}. All rights reserved.
          </p>
          <p className="tracking-wider uppercase text-[#D4AF37]/80">
            Crafted by {RESTAURANT_INFO.developer}
          </p>
        </div>
      </div>
    </footer>
  );
}
