import type { Metadata, Viewport } from "next";
import { Inter_Tight, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { QuoteModalProvider } from "@/components/context/QuoteModalContext";
import { QuoteModal } from "@/components/ui/QuoteModal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { PageLoader } from "@/components/ui/PageLoader";
import { getLocalBusinessSchema } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0A0A",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.creatorsaquarium.com"),
  alternates: {
    canonical: "https://www.creatorsaquarium.com",
  },
  title: {
    default: "Creators Aquarium | Custom Aquarium Design, Setup & Maintenance Bengaluru",
    template: "%s | Creators Aquarium",
  },
  description:
    "We design, source, build and install complete custom aquariums from 1 ft to 6 ft, with scheduled water changes, parameter testing, and ongoing care across North & East Bengaluru, within 15 km of Kammanahalli.",
  authors: [{ name: "Creators Aquarium" }],
  creator: "Creators Aquarium",
  publisher: "Creators Aquarium",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.creatorsaquarium.com",
    title: "Creators Aquarium | Custom Aquarium Design, Setup & Maintenance",
    description:
      "Custom aquariums built from 1 ft to 6 ft with scheduled maintenance, water testing, and digital logs across North & East Bengaluru.",
    siteName: "Creators Aquarium",
    images: [
      {
        url: "https://www.creatorsaquarium.com/images/scapes/moss-mountain-planted-aquascape.jpg",
        width: 1280,
        height: 584,
        alt: "Creators Aquarium Bengaluru Custom Planted Aquascape",
      },
    ],
  },
  icons: {
    icon: "/brand/icon.png",
    apple: "/brand/icon.png",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creators Aquarium | Custom Aquarium Design & Care Bengaluru",
    description:
      "Custom aquariums built from 1 ft to 6 ft with scheduled maintenance, water testing, and digital logs across North & East Bengaluru.",
    images: ["https://www.creatorsaquarium.com/images/scapes/moss-mountain-planted-aquascape.jpg"],
  },
  other: {
    "geo.region": "IN-KA",
    "geo.placename": "Kammanahalli, Bengaluru",
    "geo.position": "13.0150;77.6380",
    ICBM: "13.0150, 77.6380",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getLocalBusinessSchema();

  return (
    <html lang="en" className={`${interTight.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-white text-[#0A0A0A] antialiased selection:bg-[#0A0A0A] selection:text-white">
        <PageLoader />
        <QuoteModalProvider>
          <div className="flex flex-col min-h-screen bg-white">
            <Navbar />
            <main className="flex-grow pt-[68px]">{children}</main>
            <Footer />
          </div>
          <QuoteModal />
          <WhatsAppButton />
          <Analytics />
          <SpeedInsights />
        </QuoteModalProvider>
      </body>
    </html>
  );
}
