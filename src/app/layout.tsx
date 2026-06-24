import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
  maximumScale: 5.0,
};

export const metadata: Metadata = {
  title: "Dragon & Ruby | Premium Organic Fruit Exporters",
  description: "Experience the pinnacle of luxury agriculture. We specialize in exporting the finest, hand-selected organic Dragon Fruit and Pomegranates to global connoisseurs.",
  keywords: ["premium dragon fruit", "luxury pomegranate", "fruit export", "luxury agriculture", "organic dragon fruit", "exotic fruit global supplier"],
  authors: [{ name: "Dragon & Ruby Cultivations" }],
  robots: "index, follow",
  openGraph: {
    title: "Dragon & Ruby | Premium Organic Fruit Exporters",
    description: "Experience the pinnacle of luxury agriculture. High-end exporters of organic Dragon Fruit and Pomegranate.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="scroll-smooth"
      suppressHydrationWarning
    >
      <body 
        className="bg-background text-foreground selection:bg-gold/30 selection:text-gold antialiased overflow-x-hidden min-h-screen"
        suppressHydrationWarning
      >
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
