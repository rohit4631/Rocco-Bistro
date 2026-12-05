export type DietaryType = "veg" | "non-veg";

export interface MenuCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
}

export interface MenuItem {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  description: string;
  /** Verified INR price set by the restaurant owner; null means confirm price at restaurant */
  price: number | null;
  dietary: DietaryType;
  image: string;
  available: boolean;
  featured: boolean;
  bestseller: boolean;
  signature: boolean;
  spiceLevel?: "Mild" | "Medium" | "Bold";
  updatedAt: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  notes?: string;
}

export interface OrderEnquiry {
  id: string;
  customerName: string;
  phone: string;
  tableNumber?: string;
  orderType: "Dine-In (QR)" | "Takeaway Enquiry" | "Delivery Enquiry";
  items: {
    id: string;
    name: string;
    quantity: number;
    price: number | null;
  }[];
  estimatedSubtotal: number | null;
  hasUnpricedItems: boolean;
  notes?: string;
  status: "Pending" | "Confirmed" | "Preparing" | "Completed" | "Cancelled";
  createdAt: string;
}

export interface ReservationEnquiry {
  id: string;
  guestName: string;
  phone: string;
  email?: string;
  date: string;
  time: string;
  guests: number;
  seatingPreference: "Indoor Dining" | "Lounge & Bar" | "Family Table" | "Celebration Setup";
  specialRequests?: string;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
  createdAt: string;
}

export interface CustomerEnquiry {
  id: string;
  type: "feedback" | "enquiry";
  name: string;
  phone?: string;
  email?: string;
  rating?: number;
  message: string;
  status: "New" | "Reviewed" | "Resolved";
  createdAt: string;
}

export interface RoccoDatabase {
  categories: MenuCategory[];
  menuItems: MenuItem[];
  orders: OrderEnquiry[];
  reservations: ReservationEnquiry[];
  enquiries: CustomerEnquiry[];
}
