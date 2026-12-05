"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { RESTAURANT_INFO } from "@/lib/restaurant-info";
import type { CartItem, MenuCategory, MenuItem } from "@/lib/types";
import { DietaryBadge, formatInrPrice } from "@/components/MenuSection";
import { DishImage } from "@/components/DishImage";

interface QrMenuClientProps {
  categories: MenuCategory[];
  items: MenuItem[];
  initialTable?: string;
}

export function QrMenuClient({
  categories,
  items,
  initialTable = "",
}: QrMenuClientProps) {
  const [selectedCat, setSelectedCat] = useState("all");
  const [dietary, setDietary] = useState<"all" | "veg" | "non-veg">("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [sheetOpen, setSheetOpen] = useState(false);

  // Order form
  const [tableNumber, setTableNumber] = useState(initialTable);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedCat !== "all" && item.categoryId !== selectedCat) return false;
      if (dietary !== "all" && item.dietary !== dietary) return false;
      if (q) {
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.categoryName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [items, selectedCat, dietary, search]);

  const totalItems = cart.reduce((sum, c) => sum + c.quantity, 0);
  const pricedSubtotal = cart.reduce(
    (sum, c) => (c.menuItem.price !== null ? sum + c.menuItem.price * c.quantity : sum),
    0
  );
  const hasPriced = cart.some((c) => c.menuItem.price !== null);

  function add(item: MenuItem) {
    if (!item.available) return;
    setCart((prev) => {
      const found = prev.find((c) => c.menuItem.id === item.id);
      if (found) {
        return prev.map((c) =>
          c.menuItem.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });
  }

  function updateQty(id: string, delta: number) {
    setCart((prev) =>
      prev
        .map((c) =>
          c.menuItem.id === id ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0)
    );
  }

  async function submitOrder(e: React.FormEvent) {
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
          orderType: "Dine-In (QR)",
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
      if (!res.ok) throw new Error(data.error || "Order submission failed");
      setSubmittedId(data.order.id);
      setCart([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit");
    } finally {
      setSubmitting(false);
    }
  }

  const whatsAppLink = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello The Rocco Bistro & Bar! Table Order Enquiry${
      tableNumber ? ` (Table ${tableNumber})` : ""
    }:\n${cart
      .map(
        (c) =>
          `• ${c.menuItem.name} × ${c.quantity}${
            c.menuItem.price !== null
              ? ` (₹${c.menuItem.price * c.quantity})`
              : " (Confirm Price)"
          }`
      )
      .join("\n")}`
  )}`;

  return (
    <div className="min-h-screen bg-[#060708] text-[#F5F2EB] pb-28">
      {/* Sticky Mobile Header */}
      <header className="sticky top-0 z-30 luxury-glass border-b border-[#D4AF37]/20 px-4 py-3">
        <div className="mx-auto max-w-2xl space-y-3">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#E8C97A]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Full Site</span>
            </Link>
            <div className="text-center">
              <p className="font-serif-luxury text-lg font-semibold tracking-wider uppercase text-[#F5F2EB]">
                The Rocco
              </p>
              <p className="text-[9px] tracking-[0.24em] uppercase text-[#D4AF37]">
                Smart QR Table Menu
              </p>
            </div>
            <span className="rounded-full border border-[#D4AF37]/40 bg-[#0B3B2E]/50 px-2.5 py-1 text-[10px] font-medium text-[#F3E3B4]">
              {tableNumber ? `Table ${tableNumber}` : "Dine-In"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#9E988C]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search dishes..."
                className="w-full rounded-full border border-white/15 bg-[#101317] pl-9 pr-3 py-2 text-xs text-[#F5F2EB] placeholder:text-[#9E988C] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            <div className="inline-flex rounded-full border border-white/15 bg-[#101317] p-0.5">
              {(["all", "veg", "non-veg"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setDietary(t)}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-medium uppercase ${
                    dietary === t
                      ? "bg-[#D4AF37] text-[#060708]"
                      : "text-[#9E988C]"
                  }`}
                >
                  {t === "all" ? "All" : t === "veg" ? "Veg" : "Non"}
                </button>
              ))}
            </div>
          </div>

          {/* Category Horizontal Scroll */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedCat("all")}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-wider ${
                selectedCat === "all"
                  ? "bg-[#D4AF37] text-[#060708] font-semibold"
                  : "border border-white/10 bg-[#101317] text-[#B5AEA2]"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-wider ${
                  selectedCat === cat.id
                    ? "bg-[#D4AF37] text-[#060708] font-semibold"
                    : "border border-white/10 bg-[#101317] text-[#B5AEA2]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Mobile Dish List */}
      <main className="mx-auto max-w-2xl px-4 pt-5 space-y-3.5">
        {filtered.map((item) => {
          const qty = cart.find((c) => c.menuItem.id === item.id)?.quantity ?? 0;
          return (
            <div
              key={item.id}
              className={`flex gap-3.5 rounded-2xl border bg-[#101317] p-3.5 ${
                item.available ? "border-white/10" : "border-white/5 opacity-60"
              }`}
            >
              <DishImage
                src={item.image}
                alt={item.name}
                className="h-24 w-24 shrink-0 rounded-xl object-cover"
              />
              <div className="flex flex-1 flex-col justify-between min-w-0">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <DietaryBadge dietary={item.dietary} />
                      {item.bestseller && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold uppercase text-[#D4AF37]">
                          <Sparkles className="h-2.5 w-2.5" />
                          Bestseller
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-semibold text-[#F3E3B4]">
                      {formatInrPrice(item.price)}
                    </span>
                  </div>
                  <h2 className="mt-1 font-serif-luxury text-lg font-semibold text-[#F5F2EB] truncate">
                    {item.name}
                  </h2>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-[#9E988C]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-2.5 flex items-center justify-between">
                  <span
                    className={`text-[10px] ${
                      item.available ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {item.available ? "Available" : "Sold Out"}
                  </span>

                  {item.available &&
                    (qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => add(item)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/50 bg-[#0B3B2E]/50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F3E3B4]"
                      >
                        <Plus className="h-3 w-3" />
                        <span>Add</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37] bg-[#0B3B2E]/70 px-2 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          className="p-1 text-[#F3E3B4]"
                          aria-label="Decrease"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-xs font-bold">{qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="p-1 text-[#F3E3B4]"
                          aria-label="Increase"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          );
        })}
      </main>

      {/* Bottom Sticky Cart Bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-2xl">
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="flex w-full items-center justify-between rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8C97A] px-6 py-3.5 text-[#060708] shadow-2xl"
          >
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider">
                {totalItems} {totalItems === 1 ? "Item" : "Items"} Selected
              </span>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider">
              {hasPriced ? `₹${pricedSubtotal.toLocaleString("en-IN")} · ` : ""}
              Review Order →
            </span>
          </button>
        </div>
      )}

      {/* Mobile Order Enquiry Modal Sheet */}
      {sheetOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-t-3xl sm:rounded-2xl border border-[#D4AF37]/30 bg-[#0B0D10] p-6 max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-luxury text-2xl font-semibold text-[#F5F2EB]">
                Table Order Enquiry
              </h2>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="rounded-full border border-white/15 p-1.5 text-[#9E988C]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submittedId ? (
              <div className="rounded-2xl border border-emerald-500/30 bg-[#0B3B2E]/35 p-6 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                <p className="font-serif-luxury text-2xl text-[#F5F2EB]">
                  Sent to Kitchen &amp; Host Team
                </p>
                <p className="text-xs text-[#D8D2C7]">
                  Reference: <span className="font-mono text-[#E8C97A]">{submittedId}</span>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedId(null);
                    setSheetOpen(false);
                  }}
                  className="rounded-full bg-[#D4AF37] px-6 py-2 text-xs font-bold uppercase text-[#060708]"
                >
                  Back to Menu
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-2.5">
                  {cart.map(({ menuItem, quantity }) => (
                    <div
                      key={menuItem.id}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-[#101317] px-3.5 py-2.5 text-xs"
                    >
                      <div>
                        <p className="font-medium text-[#F5F2EB]">{menuItem.name}</p>
                        <p className="text-[#D4AF37]">{formatInrPrice(menuItem.price)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQty(menuItem.id, -1)}
                          className="rounded-full border border-white/15 p-1"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-bold">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(menuItem.id, 1)}
                          className="rounded-full border border-white/15 p-1"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <form onSubmit={submitOrder} className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your Name *"
                      className="w-full rounded-xl border border-white/15 bg-[#101317] px-3.5 py-2.5 text-xs text-[#F5F2EB]"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number *"
                      className="w-full rounded-xl border border-white/15 bg-[#101317] px-3.5 py-2.5 text-xs text-[#F5F2EB]"
                    />
                  </div>
                  <input
                    type="text"
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    placeholder="Table Number (e.g. T-04)"
                    className="w-full rounded-xl border border-white/15 bg-[#101317] px-3.5 py-2.5 text-xs text-[#F5F2EB]"
                  />
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Special instructions..."
                    className="w-full rounded-xl border border-white/15 bg-[#101317] px-3.5 py-2.5 text-xs text-[#F5F2EB]"
                  />
                  {error && <p className="text-xs text-rose-400">{error}</p>}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8C97A] py-3 text-xs font-bold uppercase tracking-wider text-[#060708]"
                  >
                    {submitting ? "Sending..." : "Submit Order Enquiry"}
                  </button>
                  <a
                    href={whatsAppLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-emerald-500/40 bg-[#0B3B2E]/50 py-2.5 text-xs font-semibold uppercase tracking-wider text-emerald-300"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
