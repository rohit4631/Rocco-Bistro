"use client";

import { useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
  MessageSquareHeart,
  PhoneCall,
  Star,
} from "lucide-react";
import { RESTAURANT_INFO } from "@/lib/restaurant-info";

export function ExperienceFormsSection() {
  // Reservation State
  const [guestName, setGuestName] = useState("");
  const [resPhone, setResPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("20:00");
  const [guests, setGuests] = useState(4);
  const [seatingPreference, setSeatingPreference] = useState<
    "Indoor Dining" | "Lounge & Bar" | "Family Table" | "Celebration Setup"
  >("Indoor Dining");
  const [specialRequests, setSpecialRequests] = useState("");
  const [resSubmitting, setResSubmitting] = useState(false);
  const [resConfirmation, setResConfirmation] = useState<string | null>(null);
  const [resError, setResError] = useState<string | null>(null);

  // Feedback / Enquiry State
  const [fbType, setFbType] = useState<"enquiry" | "feedback">("enquiry");
  const [fbName, setFbName] = useState("");
  const [fbPhone, setFbPhone] = useState("");
  const [fbRating, setFbRating] = useState(5);
  const [fbMessage, setFbMessage] = useState("");
  const [fbSubmitting, setFbSubmitting] = useState(false);
  const [fbConfirmation, setFbConfirmation] = useState<string | null>(null);
  const [fbError, setFbError] = useState<string | null>(null);

  async function submitReservation(e: React.FormEvent) {
    e.preventDefault();
    setResSubmitting(true);
    setResError(null);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName,
          phone: resPhone,
          date,
          time,
          guests,
          seatingPreference,
          specialRequests: specialRequests || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Reservation failed");
      setResConfirmation(data.reservation.id);
      setGuestName("");
      setResPhone("");
      setSpecialRequests("");
    } catch (err) {
      setResError(err instanceof Error ? err.message : "Could not submit");
    } finally {
      setResSubmitting(false);
    }
  }

  async function submitEnquiry(e: React.FormEvent) {
    e.preventDefault();
    setFbSubmitting(true);
    setFbError(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: fbType,
          name: fbName,
          phone: fbPhone || undefined,
          rating: fbType === "feedback" ? fbRating : undefined,
          message: fbMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      setFbConfirmation(data.enquiry.id);
      setFbName("");
      setFbPhone("");
      setFbMessage("");
    } catch (err) {
      setFbError(err instanceof Error ? err.message : "Could not submit");
    } finally {
      setFbSubmitting(false);
    }
  }

  return (
    <section
      id="reserve"
      className="relative py-24 sm:py-28 bg-[#090B0E] border-t border-[#D4AF37]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs tracking-[0.28em] uppercase text-[#D4AF37]">
            Concierge &amp; Hospitality
          </span>
          <h2 className="mt-3 font-serif-luxury text-3xl sm:text-5xl font-semibold text-[#F5F2EB]">
            Reserve Your{" "}
            <span className="italic font-normal gold-gradient-text">
              Evening
            </span>
          </h2>
          <p className="mt-3 text-sm text-[#9E988C]">
            Book a table, plan a private celebration, or share your dining feedback
            directly with The Rocco Bistro &amp; Bar team.
          </p>

          {/* Direct Call & WhatsApp Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#101317] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F3E3B4] hover:border-[#D4AF37]"
            >
              <PhoneCall className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
            </a>
            <a
              href={RESTAURANT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-[#0B3B2E]/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-emerald-300 hover:bg-[#0B3B2E]/80"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Table Reservation Form */}
          <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#0E1115] p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#0B3B2E]/50 text-[#E8C97A]">
                <CalendarCheck className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-serif-luxury text-2xl font-semibold text-[#F5F2EB]">
                  Table Reservation Enquiry
                </h3>
                <p className="text-xs text-[#9E988C]">
                  Open daily {RESTAURANT_INFO.hours}
                </p>
              </div>
            </div>

            {resConfirmation ? (
              <div className="rounded-xl border border-emerald-500/30 bg-[#0B3B2E]/30 p-6 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-400" />
                <p className="font-serif-luxury text-2xl text-[#F5F2EB]">
                  Reservation Request Sent
                </p>
                <p className="text-xs text-[#D8D2C7]">
                  Reference:{" "}
                  <span className="font-mono text-[#E8C97A]">{resConfirmation}</span>
                </p>
                <p className="text-xs text-[#9E988C]">
                  Our host team will confirm your table shortly via phone or WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={() => setResConfirmation(null)}
                  className="rounded-full border border-[#D4AF37]/40 px-5 py-2 text-xs uppercase tracking-wider text-[#E8C97A]"
                >
                  Make Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={submitReservation} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Guest Name *"
                    className="w-full rounded-xl border border-white/15 bg-[#101317] px-4 py-3 text-xs text-[#F5F2EB] placeholder:text-[#9E988C] focus:border-[#D4AF37] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={resPhone}
                    onChange={(e) => setResPhone(e.target.value)}
                    placeholder="Mobile / WhatsApp Number *"
                    className="w-full rounded-xl border border-white/15 bg-[#101317] px-4 py-3 text-xs text-[#F5F2EB] placeholder:text-[#9E988C] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    aria-label="Reservation date"
                    className="w-full rounded-xl border border-white/15 bg-[#101317] px-4 py-3 text-xs text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                  />
                  <input
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    aria-label="Reservation time"
                    className="w-full rounded-xl border border-white/15 bg-[#101317] px-4 py-3 text-xs text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                  />
                  <input
                    type="number"
                    min={1}
                    max={40}
                    required
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    aria-label="Number of guests"
                    placeholder="Guests"
                    className="w-full rounded-xl border border-white/15 bg-[#101317] px-4 py-3 text-xs text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <select
                  value={seatingPreference}
                  onChange={(e) =>
                    setSeatingPreference(
                      e.target.value as typeof seatingPreference
                    )
                  }
                  aria-label="Seating preference"
                  className="w-full rounded-xl border border-white/15 bg-[#101317] px-4 py-3 text-xs text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="Indoor Dining">Indoor Dining</option>
                  <option value="Lounge & Bar">Lounge &amp; Bar</option>
                  <option value="Family Table">Family Table</option>
                  <option value="Celebration Setup">Celebration Setup</option>
                </select>

                <textarea
                  rows={3}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Anniversary, birthday, high-chair, or dietary notes..."
                  className="w-full rounded-xl border border-white/15 bg-[#101317] px-4 py-3 text-xs text-[#F5F2EB] placeholder:text-[#9E988C] focus:border-[#D4AF37] focus:outline-none"
                />

                {resError && <p className="text-xs text-rose-400">{resError}</p>}

                <button
                  type="submit"
                  disabled={resSubmitting}
                  className="w-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8C97A] py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#060708] transition-opacity disabled:opacity-60"
                >
                  {resSubmitting ? "Sending..." : "Request Table Reservation"}
                </button>
              </form>
            )}
          </div>

          {/* Customer Feedback & General Enquiry Form */}
          <div className="rounded-2xl border border-white/15 bg-[#0E1115] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#0B3B2E]/50 text-[#E8C97A]">
                  <MessageSquareHeart className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-serif-luxury text-2xl font-semibold text-[#F5F2EB]">
                    Guest Feedback &amp; Enquiries
                  </h3>
                  <p className="text-xs text-[#9E988C]">
                    Events, group bookings, or dining experience notes
                  </p>
                </div>
              </div>
            </div>

            {fbConfirmation ? (
              <div className="rounded-xl border border-emerald-500/30 bg-[#0B3B2E]/30 p-6 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-400" />
                <p className="font-serif-luxury text-2xl text-[#F5F2EB]">
                  Thank You for Reaching Out
                </p>
                <p className="text-xs text-[#D8D2C7]">
                  Reference:{" "}
                  <span className="font-mono text-[#E8C97A]">{fbConfirmation}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setFbConfirmation(null)}
                  className="rounded-full border border-[#D4AF37]/40 px-5 py-2 text-xs uppercase tracking-wider text-[#E8C97A]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={submitEnquiry} className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  {(["enquiry", "feedback"] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFbType(type)}
                      className={`rounded-xl border py-2.5 text-xs font-medium uppercase tracking-wider transition-colors ${
                        fbType === type
                          ? "border-[#D4AF37] bg-[#0B3B2E]/50 text-[#F3E3B4]"
                          : "border-white/10 bg-[#101317] text-[#9E988C]"
                      }`}
                    >
                      {type === "enquiry" ? "General Enquiry" : "Share Feedback"}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={fbName}
                    onChange={(e) => setFbName(e.target.value)}
                    placeholder="Your Name *"
                    className="w-full rounded-xl border border-white/15 bg-[#101317] px-4 py-3 text-xs text-[#F5F2EB] placeholder:text-[#9E988C] focus:border-[#D4AF37] focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={fbPhone}
                    onChange={(e) => setFbPhone(e.target.value)}
                    placeholder="Phone Number (Optional)"
                    className="w-full rounded-xl border border-white/15 bg-[#101317] px-4 py-3 text-xs text-[#F5F2EB] placeholder:text-[#9E988C] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                {fbType === "feedback" && (
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#101317] px-4 py-2.5">
                    <span className="text-xs text-[#B5AEA2]">Your Rating</span>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFbRating(star)}
                          aria-label={`Rate ${star} stars`}
                          className="p-0.5"
                        >
                          <Star
                            className={`h-4 w-4 ${
                              star <= fbRating
                                ? "fill-[#D4AF37] text-[#D4AF37]"
                                : "text-white/20"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <textarea
                  rows={4}
                  required
                  value={fbMessage}
                  onChange={(e) => setFbMessage(e.target.value)}
                  placeholder={
                    fbType === "feedback"
                      ? "Tell us about your dishes, service, or ambience..."
                      : "Tell us about your private event, catering enquiry, or question..."
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#101317] px-4 py-3 text-xs text-[#F5F2EB] placeholder:text-[#9E988C] focus:border-[#D4AF37] focus:outline-none"
                />

                {fbError && <p className="text-xs text-rose-400">{fbError}</p>}

                <button
                  type="submit"
                  disabled={fbSubmitting}
                  className="w-full rounded-full border border-[#D4AF37]/60 bg-[#0B3B2E]/60 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F3E3B4] transition-colors hover:bg-[#D4AF37] hover:text-[#060708] disabled:opacity-60"
                >
                  {fbSubmitting
                    ? "Sending..."
                    : fbType === "feedback"
                      ? "Submit Feedback"
                      : "Send Enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
