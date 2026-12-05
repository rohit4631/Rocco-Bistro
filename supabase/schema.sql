-- Optional Supabase Postgres schema for permanent production persistence on Vercel
-- Paste this into Supabase SQL Editor if connecting NEXT_PUBLIC_SUPABASE_URL

create table if not exists categories (
  id text primary key,
  name text not null,
  slug text not null,
  description text not null default '',
  "sortOrder" integer not null default 0
);

create table if not exists menu_items (
  id text primary key,
  name text not null,
  "categoryId" text references categories(id) on delete set null,
  "categoryName" text not null,
  description text not null default '',
  price integer,
  dietary text not null default 'veg',
  image text not null default '/images/dish-margherita.jpg',
  available boolean not null default true,
  featured boolean not null default false,
  bestseller boolean not null default false,
  signature boolean not null default false,
  "spiceLevel" text default 'Medium',
  "updatedAt" timestamptz not null default now()
);

create table if not exists orders (
  id text primary key,
  "customerName" text not null,
  phone text not null,
  "tableNumber" text,
  "orderType" text not null,
  items jsonb not null,
  "estimatedSubtotal" integer,
  "hasUnpricedItems" boolean not null default false,
  notes text,
  status text not null default 'Pending',
  "createdAt" timestamptz not null default now()
);

create table if not exists reservations (
  id text primary key,
  "guestName" text not null,
  phone text not null,
  email text,
  date text not null,
  time text not null,
  guests integer not null default 2,
  "seatingPreference" text not null,
  "specialRequests" text,
  status text not null default 'Pending',
  "createdAt" timestamptz not null default now()
);

create table if not exists enquiries (
  id text primary key,
  type text not null,
  name text not null,
  phone text,
  email text,
  rating integer,
  message text not null,
  status text not null default 'New',
  "createdAt" timestamptz not null default now()
);
