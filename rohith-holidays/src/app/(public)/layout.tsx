import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { ToastProvider } from "@/components/ui/Toast";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://rohithholidays.com"),
  title: {
    default: "Rohith Holidays - Unforgettable Journeys, Crafted for You",
    template: "%s | Rohith Holidays",
  },
  description: "Discover curated travel experiences with Rohith Holidays. Private tours, custom itineraries, and unforgettable memories await.",
  keywords: ["travel", "tours", "holidays", "adventure", "trekking", "custom trips"],
  authors: [{ name: "Rohith Holidays" }],
  creator: "Rohith Holidays",
  publisher: "Rohith Holidays",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://rohithholidays.com",
    siteName: "Rohith Holidays",
    title: "Rohith Holidays - Unforgettable Journeys, Crafted for You",
    description: "Discover curated travel experiences with Rohith Holidays. Private tours, custom itineraries, and unforgettable memories await.",
    images: [
      { url: "/logo.webp", alt: "Rohith Holidays" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rohith Holidays - Unforgettable Journeys",
    description: "Discover curated travel experiences with Rohith Holidays.",
    images: ["/logo.webp"],
  },
};

// Keep public pages on the desktop layout in mobile browsers. The document
// remains wider than the physical screen, so visitors can scroll horizontally.
export const viewport = {
  width: 1280,
  initialScale: 1,
};

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://www.youtube-nocookie.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.youtube.com" crossOrigin="anonymous" />
      </head>
      <body className="desktop-site min-h-screen bg-white text-neutral-900 antialiased">
        <ToastProvider>
          <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-primary-700 text-white rounded-xl">
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="pt-16 lg:pt-20" role="main">
            {children}
          </main>
          <Footer />
          <WhatsAppFloat />
        </ToastProvider>
      </body>
    </html>
  );
}
