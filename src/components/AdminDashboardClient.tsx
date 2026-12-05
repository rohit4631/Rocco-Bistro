"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import {
  ArrowLeft,
  CalendarCheck,
  Check,
  Download,
  FolderPlus,
  ImagePlus,
  Lock,
  LogOut,
  MessageSquare,
  Pencil,
  Plus,
  QrCode,
  ShoppingBag,
  Trash2,
  UtensilsCrossed,
} from "lucide-react";
import type {
  CustomerEnquiry,
  MenuCategory,
  MenuItem,
  OrderEnquiry,
  ReservationEnquiry,
} from "@/lib/types";
import { formatInrPrice } from "@/components/MenuSection";
import { DishImage } from "@/components/DishImage";

interface AdminDashboardClientProps {
  initialAuthenticated: boolean;
  initialUserEmail?: string;
}

type AdminTab = "menu" | "categories" | "orders" | "reservations" | "enquiries" | "qr";

export function AdminDashboardClient({
  initialAuthenticated,
  initialUserEmail,
}: AdminDashboardClientProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [userEmail, setUserEmail] = useState(initialUserEmail || "");

  // Login form
  const [loginEmail, setLoginEmail] = useState("owner@theroccobistro.in");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard data
  const [activeTab, setActiveTab] = useState<AdminTab>("menu");
  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [orders, setOrders] = useState<OrderEnquiry[]>([]);
  const [reservations, setReservations] = useState<ReservationEnquiry[]>([]);
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // Add / Edit Dish Modal
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [showDishForm, setShowDishForm] = useState(false);
  const [dishName, setDishName] = useState("");
  const [dishCategoryId, setDishCategoryId] = useState("");
  const [dishDescription, setDishDescription] = useState("");
  const [dishPrice, setDishPrice] = useState("");
  const [dishDietary, setDishDietary] = useState<"veg" | "non-veg">("veg");
  const [dishImage, setDishImage] = useState("/images/dish-margherita.jpg");
  const [dishAvailable, setDishAvailable] = useState(true);
  const [dishBestseller, setDishBestseller] = useState(false);
  const [dishFeatured, setDishFeatured] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingDish, setSavingDish] = useState(false);

  // New Category
  const [newCatName, setNewCatName] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");

  // QR Generator
  const [qrTable, setQrTable] = useState("T-01");
  const [qrDataUrl, setQrDataUrl] = useState("");

  async function loadAllData() {
    setLoadingData(true);
    try {
      const [menuRes, ordersRes, resRes, enqRes] = await Promise.all([
        fetch("/api/menu"),
        fetch("/api/orders"),
        fetch("/api/reservations"),
        fetch("/api/enquiries"),
      ]);
      if (menuRes.ok) {
        const m = await menuRes.json();
        setCategories(m.categories || []);
        setItems(m.items || []);
      }
      if (ordersRes.ok) {
        const o = await ordersRes.json();
        setOrders(o.orders || []);
      }
      if (resRes.ok) {
        const r = await resRes.json();
        setReservations(r.reservations || []);
      }
      if (enqRes.ok) {
        const e = await enqRes.json();
        setEnquiries(e.enquiries || []);
      }
    } finally {
      setLoadingData(false);
    }
  }

  useEffect(() => {
    if (authenticated) {
      loadAllData();
    }
  }, [authenticated]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = `${window.location.origin}/qr?table=${encodeURIComponent(qrTable || "T-01")}`;
    QRCode.toDataURL(url, {
      width: 320,
      margin: 2,
      color: { dark: "#060708", light: "#F5F2EB" },
    })
      .then(setQrDataUrl)
      .catch(() => {});
  }, [qrTable]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      setUserEmail(data.email);
      setAuthenticated(true);
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Invalid credentials");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
  }

  function openNewDishForm() {
    setEditingItem(null);
    setDishName("");
    setDishCategoryId(categories[0]?.id || "");
    setDishDescription("");
    setDishPrice("");
    setDishDietary("veg");
    setDishImage("/images/dish-margherita.jpg");
    setDishAvailable(true);
    setDishBestseller(false);
    setDishFeatured(false);
    setShowDishForm(true);
  }

  function openEditDishForm(item: MenuItem) {
    setEditingItem(item);
    setDishName(item.name);
    setDishCategoryId(item.categoryId);
    setDishDescription(item.description);
    setDishPrice(item.price !== null ? String(item.price) : "");
    setDishDietary(item.dietary);
    setDishImage(item.image);
    setDishAvailable(item.available);
    setDishBestseller(item.bestseller);
    setDishFeatured(item.featured);
    setShowDishForm(true);
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok && data.url) {
        setDishImage(data.url);
      }
    } finally {
      setUploadingImage(false);
    }
  }

  async function handleSaveDish(e: React.FormEvent) {
    e.preventDefault();
    setSavingDish(true);
    const parsedPrice = dishPrice.trim() ? Number(dishPrice) : null;
    const payload = {
      name: dishName,
      categoryId: dishCategoryId,
      description: dishDescription,
      price: parsedPrice && !Number.isNaN(parsedPrice) && parsedPrice > 0 ? parsedPrice : null,
      dietary: dishDietary,
      image: dishImage,
      available: dishAvailable,
      bestseller: dishBestseller,
      featured: dishFeatured,
    };

    try {
      const res = editingItem
        ? await fetch(`/api/menu/${editingItem.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/menu", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
      if (res.ok) {
        setShowDishForm(false);
        await loadAllData();
      }
    } finally {
      setSavingDish(false);
    }
  }

  async function toggleAvailability(item: MenuItem) {
    const res = await fetch(`/api/menu/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ available: !item.available }),
    });
    if (res.ok) {
      setItems((prev) =>
        prev.map((m) => (m.id === item.id ? { ...m, available: !m.available } : m))
      );
    }
  }

  async function deleteDish(id: string) {
    const res = await fetch(`/api/menu/${id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((m) => m.id !== id));
    }
  }

  async function createCategory(e: React.FormEvent) {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newCatName, description: newCatDesc }),
    });
    if (res.ok) {
      setNewCatName("");
      setNewCatDesc("");
      await loadAllData();
    }
  }

  async function deleteCategory(id: string) {
    const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
    if (res.ok) {
      setCategories((prev) => prev.filter((c) => c.id !== id));
    }
  }

  async function updateOrderStatus(id: string, status: OrderEnquiry["status"]) {
    const res = await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    }
  }

  async function updateReservationStatus(
    id: string,
    status: ReservationEnquiry["status"]
  ) {
    const res = await fetch(`/api/reservations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setReservations((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status } : r))
      );
    }
  }

  async function updateEnquiryStatus(id: string, status: CustomerEnquiry["status"]) {
    const res = await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    }
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#060708] flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-[#D4AF37]/30 bg-[#0E1115] p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#0B3B2E]/50 text-[#E8C97A]">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="font-serif-luxury text-3xl font-semibold text-[#F5F2EB]">
              Owner Portal
            </h1>
            <p className="text-xs text-[#9E988C]">
              The Rocco Bistro &amp; Bar · Sangrur
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#D4AF37] mb-1.5">
                Owner Email
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#101317] px-4 py-3 text-xs text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#D4AF37] mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter owner password"
                className="w-full rounded-xl border border-white/15 bg-[#101317] px-4 py-3 text-xs text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {loginError && <p className="text-xs text-rose-400">{loginError}</p>}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8C97A] py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#060708]"
            >
              {loggingIn ? "Signing In..." : "Sign In to Dashboard"}
            </button>
          </form>

          <div className="rounded-xl border border-white/10 bg-[#101317] p-3.5 text-[11px] text-[#9E988C] space-y-1">
            <p className="text-[#E8C97A] font-medium">Default Owner Access (Demo):</p>
            <p>
              Email: <code className="text-[#F5F2EB]">owner@theroccobistro.in</code>
            </p>
            <p>
              Password: <code className="text-[#F5F2EB]">rocco2026</code>
            </p>
          </div>

          <div className="text-center">
            <Link href="/" className="text-xs text-[#D4AF37] hover:underline">
              ← Return to Restaurant Portal
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#060708] text-[#F5F2EB]">
      {/* Top Bar */}
      <header className="border-b border-[#D4AF37]/20 bg-[#0B0D10] px-4 sm:px-8 py-4">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-[#E8C97A] hover:border-[#D4AF37]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Live Site</span>
            </Link>
            <div>
              <h1 className="font-serif-luxury text-2xl font-semibold text-[#F5F2EB]">
                The Rocco Owner Command Center
              </h1>
              <p className="text-[11px] text-[#9E988C]">
                Signed in as {userEmail} · Changes sync immediately to Menu &amp; QR Portal
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs text-[#B5AEA2] hover:border-rose-500/50 hover:text-rose-300"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-8 py-8 space-y-6">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
          {(
            [
              { id: "menu", label: `Menu (${items.length})`, icon: UtensilsCrossed },
              { id: "categories", label: `Categories (${categories.length})`, icon: FolderPlus },
              { id: "orders", label: `Orders (${orders.length})`, icon: ShoppingBag },
              { id: "reservations", label: `Reservations (${reservations.length})`, icon: CalendarCheck },
              { id: "enquiries", label: `Enquiries (${enquiries.length})`, icon: MessageSquare },
              { id: "qr", label: "Table QR Codes", icon: QrCode },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                  activeTab === tab.id
                    ? "border-[#D4AF37] bg-[#D4AF37] text-[#060708] font-semibold"
                    : "border-white/10 bg-[#101317] text-[#B5AEA2] hover:border-[#D4AF37]/40"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {loadingData && (
          <p className="text-xs text-[#D4AF37]">Refreshing live restaurant data...</p>
        )}

        {/* MENU MANAGEMENT TAB */}
        {activeTab === "menu" && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-luxury text-2xl text-[#F5F2EB]">
                Menu Items &amp; Live Pricing
              </h2>
              <button
                type="button"
                onClick={openNewDishForm}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8C97A] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#060708]"
              >
                <Plus className="h-4 w-4" />
                <span>Add New Dish</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col rounded-2xl border border-white/10 bg-[#101317] overflow-hidden"
                >
                  <div className="flex gap-3 p-4">
                    <DishImage
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] uppercase tracking-wider text-[#D4AF37]">
                        {item.categoryName} · {item.dietary.toUpperCase()}
                      </p>
                      <h3 className="font-serif-luxury text-lg font-semibold text-[#F5F2EB] truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#F3E3B4] mt-0.5">
                        {formatInrPrice(item.price)}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[11px] text-[#9E988C]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-white/10 px-4 py-3 text-xs">
                    <button
                      type="button"
                      onClick={() => toggleAvailability(item)}
                      className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                        item.available
                          ? "bg-emerald-950 text-emerald-300 border border-emerald-500/30"
                          : "bg-rose-950 text-rose-300 border border-rose-500/30"
                      }`}
                    >
                      {item.available ? "Available" : "Unavailable"}
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditDishForm(item)}
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-[11px] text-[#E8C97A] hover:border-[#D4AF37]"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteDish(item.id)}
                        aria-label={`Delete ${item.name}`}
                        className="rounded-full border border-white/15 p-1.5 text-rose-400 hover:border-rose-500/50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CATEGORIES TAB */}
        {activeTab === "categories" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={createCategory}
              className="lg:col-span-4 rounded-2xl border border-[#D4AF37]/25 bg-[#101317] p-6 space-y-4 h-fit"
            >
              <h2 className="font-serif-luxury text-2xl text-[#F5F2EB]">
                Create Category
              </h2>
              <input
                type="text"
                required
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="Category Name (e.g. Mocktails)"
                className="w-full rounded-xl border border-white/15 bg-[#0B0D10] px-4 py-2.5 text-xs text-[#F5F2EB]"
              />
              <textarea
                rows={3}
                value={newCatDesc}
                onChange={(e) => setNewCatDesc(e.target.value)}
                placeholder="Short description..."
                className="w-full rounded-xl border border-white/15 bg-[#0B0D10] px-4 py-2.5 text-xs text-[#F5F2EB]"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#D4AF37] py-2.5 text-xs font-bold uppercase tracking-wider text-[#060708]"
              >
                Add Category
              </button>
            </form>

            <div className="lg:col-span-8 space-y-3">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-[#101317] px-5 py-4"
                >
                  <div>
                    <p className="font-serif-luxury text-xl text-[#F5F2EB]">
                      {cat.name}
                    </p>
                    <p className="text-xs text-[#9E988C]">{cat.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteCategory(cat.id)}
                    aria-label={`Delete ${cat.name}`}
                    className="rounded-full border border-white/15 p-2 text-rose-400 hover:border-rose-500/50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            <h2 className="font-serif-luxury text-2xl text-[#F5F2EB]">
              Submitted Order Enquiries
            </h2>
            {orders.length === 0 ? (
              <p className="text-sm text-[#9E988C]">
                No order enquiries submitted yet. Orders from the main menu and QR
                menu appear here.
              </p>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-2xl border border-white/10 bg-[#101317] p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs text-[#D4AF37]">
                        {order.id}
                      </span>
                      <h3 className="font-serif-luxury text-xl text-[#F5F2EB]">
                        {order.customerName} · {order.phone}
                      </h3>
                      <p className="text-xs text-[#9E988C]">
                        {order.orderType}
                        {order.tableNumber ? ` · Table ${order.tableNumber}` : ""} ·{" "}
                        {new Date(order.createdAt).toLocaleString("en-IN")}
                      </p>
                    </div>
                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateOrderStatus(
                          order.id,
                          e.target.value as OrderEnquiry["status"]
                        )
                      }
                      className="rounded-full border border-[#D4AF37]/40 bg-[#0B0D10] px-4 py-1.5 text-xs text-[#F3E3B4]"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Preparing">Preparing</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                  <div className="border-t border-white/10 pt-3 text-xs text-[#D8D2C7] space-y-1">
                    {order.items.map((it) => (
                      <p key={it.id}>
                        • {it.name} × {it.quantity}{" "}
                        {it.price !== null
                          ? `(₹${(it.price * it.quantity).toLocaleString("en-IN")})`
                          : "(Confirm Price)"}
                      </p>
                    ))}
                    {order.notes && (
                      <p className="text-[#9E988C] pt-1">Note: {order.notes}</p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* RESERVATIONS TAB */}
        {activeTab === "reservations" && (
          <div className="space-y-4">
            <h2 className="font-serif-luxury text-2xl text-[#F5F2EB]">
              Table Reservation Enquiries
            </h2>
            {reservations.length === 0 ? (
              <p className="text-sm text-[#9E988C]">No reservation requests yet.</p>
            ) : (
              reservations.map((res) => (
                <div
                  key={res.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#101317] p-5"
                >
                  <div>
                    <span className="font-mono text-xs text-[#D4AF37]">
                      {res.id}
                    </span>
                    <h3 className="font-serif-luxury text-xl text-[#F5F2EB]">
                      {res.guestName} · {res.guests} Guests
                    </h3>
                    <p className="text-xs text-[#D8D2C7]">
                      {res.date} at {res.time} · {res.seatingPreference} · {res.phone}
                    </p>
                    {res.specialRequests && (
                      <p className="mt-1 text-xs text-[#9E988C]">
                        Note: {res.specialRequests}
                      </p>
                    )}
                  </div>
                  <select
                    value={res.status}
                    onChange={(e) =>
                      updateReservationStatus(
                        res.id,
                        e.target.value as ReservationEnquiry["status"]
                      )
                    }
                    className="rounded-full border border-[#D4AF37]/40 bg-[#0B0D10] px-4 py-1.5 text-xs text-[#F3E3B4]"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              ))
            )}
          </div>
        )}

        {/* ENQUIRIES TAB */}
        {activeTab === "enquiries" && (
          <div className="space-y-4">
            <h2 className="font-serif-luxury text-2xl text-[#F5F2EB]">
              Customer Enquiries &amp; Feedback
            </h2>
            {enquiries.length === 0 ? (
              <p className="text-sm text-[#9E988C]">No enquiries or feedback yet.</p>
            ) : (
              enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#101317] p-5"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#0B3B2E] px-2.5 py-0.5 text-[10px] uppercase text-[#E8C97A]">
                        {enq.type}
                      </span>
                      {enq.rating && (
                        <span className="text-xs text-[#D4AF37]">
                          {enq.rating} / 5 ★
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif-luxury text-xl text-[#F5F2EB]">
                      {enq.name} {enq.phone ? `· ${enq.phone}` : ""}
                    </h3>
                    <p className="text-xs text-[#D8D2C7]">{enq.message}</p>
                  </div>
                  <select
                    value={enq.status}
                    onChange={(e) =>
                      updateEnquiryStatus(
                        enq.id,
                        e.target.value as CustomerEnquiry["status"]
                      )
                    }
                    className="rounded-full border border-[#D4AF37]/40 bg-[#0B0D10] px-4 py-1.5 text-xs text-[#F3E3B4]"
                  >
                    <option value="New">New</option>
                    <option value="Reviewed">Reviewed</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
              ))
            )}
          </div>
        )}

        {/* QR GENERATOR TAB */}
        {activeTab === "qr" && (
          <div className="max-w-xl rounded-2xl border border-[#D4AF37]/25 bg-[#101317] p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-serif-luxury text-2xl text-[#F5F2EB]">
                Table Smart QR Generator
              </h2>
              <p className="mt-1 text-xs text-[#9E988C]">
                Generate printable table QR codes that open the mobile-first digital
                menu with the table number pre-tagged.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="text"
                value={qrTable}
                onChange={(e) => setQrTable(e.target.value)}
                placeholder="Table Label (e.g. T-01, Lounge-2)"
                className="flex-1 rounded-xl border border-white/15 bg-[#0B0D10] px-4 py-2.5 text-xs text-[#F5F2EB]"
              />
              {qrDataUrl && (
                <a
                  href={qrDataUrl}
                  download={`rocco-qr-${qrTable || "table"}.png`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#060708]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PNG</span>
                </a>
              )}
            </div>

            {qrDataUrl && (
              <div className="flex flex-col items-center rounded-2xl border border-[#D4AF37]/30 bg-[#060708] p-6 space-y-3">
                <img
                  src={qrDataUrl}
                  alt={`QR Code for Table ${qrTable}`}
                  className="h-56 w-56 rounded-xl"
                />
                <p className="font-serif-luxury text-lg text-[#F3E3B4]">
                  The Rocco Bistro &amp; Bar · Table {qrTable || "T-01"}
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Add / Edit Dish Modal */}
      {showDishForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-[#D4AF37]/30 bg-[#0B0D10] p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <h2 className="font-serif-luxury text-2xl font-semibold text-[#F5F2EB]">
              {editingItem ? `Edit ${editingItem.name}` : "Add New Dish"}
            </h2>
            <form onSubmit={handleSaveDish} className="space-y-3.5">
              <input
                type="text"
                required
                value={dishName}
                onChange={(e) => setDishName(e.target.value)}
                placeholder="Dish Name *"
                className="w-full rounded-xl border border-white/15 bg-[#101317] px-4 py-2.5 text-xs text-[#F5F2EB]"
              />

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={dishCategoryId}
                  onChange={(e) => setDishCategoryId(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#101317] px-3 py-2.5 text-xs text-[#F5F2EB]"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  min={0}
                  value={dishPrice}
                  onChange={(e) => setDishPrice(e.target.value)}
                  placeholder="INR Price (blank = Confirm)"
                  className="w-full rounded-xl border border-white/15 bg-[#101317] px-4 py-2.5 text-xs text-[#F5F2EB]"
                />
              </div>

              <textarea
                rows={3}
                value={dishDescription}
                onChange={(e) => setDishDescription(e.target.value)}
                placeholder="Dish description & key ingredients..."
                className="w-full rounded-xl border border-white/15 bg-[#101317] px-4 py-2.5 text-xs text-[#F5F2EB]"
              />

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={dishDietary}
                  onChange={(e) =>
                    setDishDietary(e.target.value as "veg" | "non-veg")
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#101317] px-3 py-2.5 text-xs text-[#F5F2EB]"
                >
                  <option value="veg">Vegetarian</option>
                  <option value="non-veg">Non-Vegetarian</option>
                </select>

                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#0B3B2E]/40 px-3 py-2.5 text-xs text-[#E8C97A]">
                  <ImagePlus className="h-4 w-4" />
                  <span>{uploadingImage ? "Uploading..." : "Upload Photo"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <input
                type="text"
                value={dishImage}
                onChange={(e) => setDishImage(e.target.value)}
                placeholder="Image URL (/images/...)"
                className="w-full rounded-xl border border-white/15 bg-[#101317] px-4 py-2 text-[11px] text-[#9E988C]"
              />

              <div className="flex flex-wrap gap-4 text-xs">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dishAvailable}
                    onChange={(e) => setDishAvailable(e.target.checked)}
                  />
                  <span>Available</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dishBestseller}
                    onChange={(e) => setDishBestseller(e.target.checked)}
                  />
                  <span>Bestseller</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dishFeatured}
                    onChange={(e) => setDishFeatured(e.target.checked)}
                  />
                  <span>Featured</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowDishForm(false)}
                  className="rounded-full border border-white/15 px-5 py-2 text-xs text-[#B5AEA2]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingDish}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-6 py-2 text-xs font-bold uppercase text-[#060708]"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>{savingDish ? "Saving..." : "Save Dish"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
