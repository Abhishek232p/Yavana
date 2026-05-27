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
  title: "YAVANĀ Pushkar — Where Silence Becomes an Experience",
  description:
    "A hidden sanctuary café in Pushkar. Spiritual minimalism meets European aesthetics. Step into stillness.",
  keywords: [
    "YAVANA",
    "Pushkar",
    "Café",
    "Sanctuary",
    "Spiritual",
    "Minimalism",
    "Luxury",
    "Rooftop",
    "Slow Living",
  ],
  authors: [{ name: "YAVANĀ Pushkar" }],
  icons: {
    icon: "/lotus-icon.png",
  },
  openGraph: {
    title: "YAVANĀ Pushkar — Where Silence Becomes an Experience",
    description:
      "A hidden sanctuary café in Pushkar. Spiritual minimalism meets European aesthetics.",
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
        {children}
        <Toaster />
      </body>
    </html>
  );
}
