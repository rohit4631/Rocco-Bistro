"use client";

import { Clock, ExternalLink, MapPin, Navigation, Phone } from "lucide-react";
import { RESTAURANT_INFO } from "@/lib/restaurant-info";

export function LocationSection() {
  return (
    <section
      id="location"
      className="relative py-24 sm:py-28 bg-[#060708] border-t border-[#D4AF37]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Info Card */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#D4AF37]/25 bg-[#0E1115] p-7 sm:p-9">
            <div className="space-y-6">
              <div>
                <span className="inline-block text-xs tracking-[0.28em] uppercase text-[#D4AF37]">
                  Visit Us in Sangrur
                </span>
                <h2 className="mt-3 font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#F5F2EB]">
                  Find{" "}
                  <span className="italic font-normal gold-gradient-text">
                    The Rocco
                  </span>
                </h2>
              </div>

              <div className="space-y-5 pt-2">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#0B3B2E]/50 text-[#E8C97A]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
                      Official Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#E7E2D8]">
                      {RESTAURANT_INFO.name}
                      <br />
                      {RESTAURANT_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#0B3B2E]/50 text-[#E8C97A]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
                      Opening Hours
                    </p>
                    <p className="mt-1 text-sm text-[#E7E2D8]">
                      {RESTAURANT_INFO.hours}
                    </p>
                    <p className="text-xs text-[#9E988C]">
                      {RESTAURANT_INFO.hoursDays}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#0B3B2E]/50 text-[#E8C97A]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
                      Direct Contact
                    </p>
                    <a
                      href={RESTAURANT_INFO.phoneHref}
                      className="mt-1 inline-block text-base font-medium text-[#F3E3B4] hover:underline"
                    >
                      {RESTAURANT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8C97A] px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#060708]"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Get Directions</span>
              </a>

              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#0B3B2E]/40 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F3E3B4] hover:border-[#D4AF37]"
              >
                <span>Open in Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Interactive Google Map */}
          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#0E1115] min-h-[380px] lg:min-h-[460px] relative">
            {/* Ambient fallback layer if iframe is blocked by network/ad-blocker */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-[radial-gradient(circle_at_center,rgba(11,59,46,0.35),#0B0D10_70%)]">
              <MapPin className="h-9 w-9 text-[#D4AF37] mb-3" />
              <p className="font-serif-luxury text-2xl text-[#F5F2EB]">
                {RESTAURANT_INFO.name}
              </p>
              <p className="mt-1 text-xs text-[#9E988C] max-w-sm">
                {RESTAURANT_INFO.address}
              </p>
              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#0B3B2E]/60 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#F3E3B4]"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Launch Google Maps</span>
              </a>
            </div>
            <iframe
              title="The Rocco Bistro & Bar Sangrur Location Map"
              src={RESTAURANT_INFO.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="relative z-10 h-full w-full min-h-[380px] border-0 grayscale-[25%] contrast-[1.06]"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
