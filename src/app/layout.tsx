import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { RESTAURANT_INFO } from "@/lib/restaurant-info";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://rocco-bistro.vercel.app"
  ),
  title: "The Rocco Bistro & Bar | Fine Dining & Cocktail Lounge in Sangrur",
  description:
    "Discover exceptional flavours, luxury ambience, wood-fired Italian pizza & pasta, charcoal tandoori specialities, and craft mocktails at The Rocco Bistro & Bar, Patiala Road, Sangrur, Punjab.",
  keywords: [
    "The Rocco Bistro & Bar Sangrur",
    "Restaurant in Sangrur",
    "Italian restaurant in Sangrur",
    "Pizza and pasta in Sangrur",
    "Fine dining in Sangrur",
    "The Rocco Sangrur",
    "Best restaurant Patiala Road Sangrur",
  ],
  openGraph: {
    title: "The Rocco Bistro & Bar — Sangrur | An Experience Beyond The Ordinary",
    description:
      "Luxury European bistro & bar dining in Sangrur, Punjab. Explore our live digital menu, reserve your table, and experience culinary craft.",
    type: "website",
    locale: "en_IN",
    siteName: "The Rocco Bistro & Bar",
    images: [
      {
        url: "/images/hero-dining.jpg",
        width: 1200,
        height: 675,
        alt: "The Rocco Bistro & Bar Luxury Dining Room in Sangrur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Rocco Bistro & Bar — Sangrur",
    description:
      "An Experience Beyond The Ordinary. Italian, North Indian, Tandoori & Oriental dining on Patiala Road, Sangrur.",
    images: ["/images/hero-dining.jpg"],
  },
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: RESTAURANT_INFO.name,
  image: ["/images/hero-dining.jpg", "/images/interior-bar.jpg"],
  telephone: "+91-75080-10057",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Patiala Road, Opposite Verka Milk Plant, Friends Colony",
    addressLocality: "Sangrur",
    addressRegion: "Punjab",
    postalCode: "148001",
    addressCountry: "IN",
  },
  servesCuisine: ["Italian", "North Indian", "Chinese", "Tandoori", "Seafood"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "11:00",
      closes: "23:30",
    },
  ],
  hasMap: RESTAURANT_INFO.googleMapsUrl,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#060708] text-[#F5F2EB] selection:bg-[#D4AF37]/30 selection:text-[#F3E3B4]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
