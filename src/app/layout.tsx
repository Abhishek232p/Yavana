import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "YAVANĀ Pushkar",
  description:
    "A quiet courtyard café in Pushkar. Coffee, fresh food, and thick stone walls.",
  keywords: [
    "YAVANA",
    "Pushkar",
    "Café",
    "Coffee",
    "Roastery",
    "Food",
    "Rajasthan",
  ],
  authors: [{ name: "YAVANĀ" }],
  icons: {
    icon: "/lotus-icon.png",
  },
  openGraph: {
    title: "YAVANĀ Pushkar",
    description:
      "A quiet courtyard café in Pushkar. Coffee, fresh food, and thick stone walls.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cormorant.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CafeOrCoffeeShop",
              "name": "YAVANĀ Pushkar",
              "image": "https://yavana.vercel.app/images/space-arch.jpg",
              "description": "A quiet courtyard café in Pushkar. Coffee, fresh food, and thick stone walls.",
              "url": "https://yavana.vercel.app",
              "telephone": "+91 73879 49950",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Brahma Temple Road",
                "addressLocality": "Pushkar",
                "addressRegion": "Rajasthan",
                "postalCode": "305022",
                "addressCountry": "IN"
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "08:00",
                  "closes": "22:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Saturday", "Sunday"],
                  "opens": "09:00",
                  "closes": "23:00"
                }
              ],
              "priceRange": "₹₹",
              "menu": "https://yavana.vercel.app/menu"
            })
          }}
        />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
