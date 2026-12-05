"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { RESTAURANT_INFO } from "@/lib/restaurant-info";
import type { CartItem } from "@/lib/types";
import { formatInrPrice } from "@/components/MenuSection";
import { DishImage } from "@/components/DishImage";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  onClose,
  cart,
  onUpdateQuantity,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [orderType, setOrderType] = useState<
    "Dine-In (QR)" | "Takeaway Enquiry" | "Delivery Enquiry"
  >("Dine-In (QR)");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const pricedTotal = cart.reduce((sum, entry) => {
    if (entry.menuItem.price === null) return sum;
    return sum + entry.menuItem.price * entry.quantity;
  }, 0);
  const hasPricedItems = cart.some((c) => c.menuItem.price !== null);
  const hasUnpricedItems = cart.some((c) => c.menuItem.price === null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!cart.length) return;
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          phone,
          tableNumber: tableNumber || undefined,
          orderType,
          notes: notes || undefined,
          items: cart.map((c) => ({
            id: c.menuItem.id,
            name: c.menuItem.name,
            quantity: c.quantity,
            price: c.menuItem.price,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not submit order enquiry");
      }
      setSubmittedId(data.order.id);
      onClearCart();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed");
    } finally {
      setSubmitting(false);
    }
  }

  function buildWhatsAppUrl() {
    const lines = cart.map(
      (c) =>
        `• ${c.menuItem.name} × ${c.quantity}${
          c.menuItem.price !== null ? ` (₹${c.menuItem.price * c.quantity})` : " (Confirm Price)"
        }`
    );
    const msg = `Hello The Rocco Bistro & Bar! I would like to place an ${orderType} enquiry:\n${lines.join(
      "\n"
    )}\n${
      customerName ? `Name: ${customerName}\n` : ""
    }${tableNumber ? `Table: ${tableNumber}\n` : ""}${notes ? `Notes: ${notes}` : ""}`;
    return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            aria-label="Order enquiry cart"
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#D4AF37]/25 bg-[#0B0D10] text-[#F5F2EB]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#D4AF37]" />
                <div>
                  <h2 className="font-serif-luxury text-2xl font-semibold">
                    Your Order Enquiry
                  </h2>
                  <p className="text-[11px] text-[#9E988C]">
                    The Rocco Bistro &amp; Bar · Sangrur
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                className="rounded-full border border-white/15 p-2 text-[#B5AEA2] hover:border-[#D4AF37] hover:text-[#F5F2EB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {submittedId ? (
                <div className="rounded-2xl border border-emerald-500/30 bg-[#0B3B2E]/35 p-6 text-center space-y-3">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                  <h3 className="font-serif-luxury text-2xl text-[#F5F2EB]">
                    Enquiry Received
                  </h3>
                  <p className="text-xs text-[#D8D2C7]">
                    Reference ID:{" "}
                    <span className="font-mono font-semibold text-[#E8C97A]">
                      {submittedId}
                    </span>
                  </p>
                  <p className="text-xs text-[#9E988C] leading-relaxed">
                    Our hospitality team has received your selection and will confirm
                    current pricing and preparation shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedId(null);
                      onClose();
                    }}
                    className="mt-2 rounded-full bg-[#D4AF37] px-6 py-2 text-xs font-bold uppercase tracking-wider text-[#060708]"
                  >
                    Done
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <ShoppingBag className="mx-auto h-10 w-10 text-[#D4AF37]/40" />
                  <p className="font-serif-luxury text-2xl text-[#F5F2EB]">
                    Your selection is empty
                  </p>
                  <p className="text-xs text-[#9E988C]">
                    Browse our digital menu and add dishes to submit an order enquiry.
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-3">
                    {cart.map(({ menuItem, quantity }) => (
                      <div
                        key={menuItem.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#101317] p-3.5"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <DishImage
                            src={menuItem.image}
                            alt={menuItem.name}
                            className="h-12 w-12 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-[#F5F2EB]">
                              {menuItem.name}
                            </p>
                            <p className="text-xs text-[#D4AF37]">
                              {formatInrPrice(menuItem.price)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(menuItem.id, -1)}
                            aria-label="Decrease quantity"
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 hover:border-[#D4AF37]"
                          >
                            {quantity === 1 ? (
                              <Trash2 className="h-3.5 w-3.5 text-rose-400" />
                            ) : (
                              <Minus className="h-3.5 w-3.5" />
                            )}
                          </button>
                          <span className="min-w-5 text-center text-xs font-semibold">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(menuItem.id, 1)}
                            aria-label="Increase quantity"
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 hover:border-[#D4AF37]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Subtotal Summary */}
                  <div className="rounded-xl border border-[#D4AF37]/25 bg-[#0B3B2E]/25 p-4 space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#D8D2C7]">Estimated Subtotal</span>
                      <span className="font-semibold text-[#F3E3B4]">
                        {hasPricedItems
                          ? `₹${pricedTotal.toLocaleString("en-IN")}`
                          : "Confirm at Restaurant"}
                      </span>
                    </div>
                    {hasUnpricedItems && (
                      <p className="text-[11px] text-[#9E988C]">
                        * Some selected items require live price confirmation from the
                        restaurant.
                      </p>
                    )}
                  </div>

                  {/* Order Enquiry Form */}
                  <form onSubmit={handleSubmit} className="space-y-3.5 pt-2">
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          "Dine-In (QR)",
                          "Takeaway Enquiry",
                          "Delivery Enquiry",
                        ] as const
                      ).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setOrderType(type)}
                          className={`rounded-lg border px-2 py-2 text-[10px] font-medium uppercase tracking-wider transition-colors ${
                            orderType === type
                              ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#F3E3B4]"
                              : "border-white/10 bg-[#101317] text-[#9E988C]"
                          }`}
                        >
                          {type.replace(" Enquiry", "")}
                        </button>
                      ))}
                    </div>

                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your Full Name *"
                      className="w-full rounded-xl border border-white/15 bg-[#101317] px-3.5 py-2.5 text-xs text-[#F5F2EB] placeholder:text-[#9E988C] focus:border-[#D4AF37] focus:outline-none"
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone Number *"
                        className="w-full rounded-xl border border-white/15 bg-[#101317] px-3.5 py-2.5 text-xs text-[#F5F2EB] placeholder:text-[#9E988C] focus:border-[#D4AF37] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        placeholder="Table # (if Dine-In)"
                        className="w-full rounded-xl border border-white/15 bg-[#101317] px-3.5 py-2.5 text-xs text-[#F5F2EB] placeholder:text-[#9E988C] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Spice preferences, allergies, or special instructions..."
                      className="w-full rounded-xl border border-white/15 bg-[#101317] px-3.5 py-2.5 text-xs text-[#F5F2EB] placeholder:text-[#9E988C] focus:border-[#D4AF37] focus:outline-none"
                    />

                    {error && (
                      <p className="text-xs text-rose-400">{error}</p>
                    )}

                    <div className="space-y-2.5 pt-1">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8C97A] py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#060708] transition-opacity disabled:opacity-60"
                      >
                        {submitting ? "Submitting..." : "Submit Order Enquiry"}
                      </button>

                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-full border border-emerald-500/40 bg-[#0B3B2E]/50 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300 hover:bg-[#0B3B2E]/80"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Send via WhatsApp</span>
                      </a>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
