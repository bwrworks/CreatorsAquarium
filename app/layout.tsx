import type { Metadata } from "next";
import localFont from "next/font/local";
import { Plus_Jakarta_Sans } from "next/font/google";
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

const foundationDisplay = localFont({
  src: "./fonts/FoundationTitlesHand-SemiBold.ttf",
  variable: "--font-foundation",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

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
    "We design, source, build and install complete custom aquariums from 1 ft to 6 ft, then provide disciplined ongoing maintenance across Bengaluru.",
  keywords: [
    "aquarium maintenance Bangalore",
    "fish tank cleaning Bengaluru",
    "aquarium maintenance Bengaluru",
    "fish tank cleaning Bangalore",
    "planted aquarium Bangalore",
    "aquascaping Bangalore",
    "aquarium setup Bangalore",
    "custom aquarium installation Bengaluru",
    "marine aquarium maintenance Bangalore",
    "aquarium AMC Bangalore",
    "aquarium relocation Bengaluru",
    "fish tank service Indiranagar",
    "aquarium service Koramangala",
    "aquarium cleaning Whitefield",
    "aquarium service HSR Layout",
  ],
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
      "We design, source, build and install complete custom aquariums from 1 ft to 6 ft, then provide disciplined ongoing care across Bengaluru.",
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
      "We design, source, build and install complete custom aquariums from 1 ft to 6 ft, then provide disciplined ongoing care across Bengaluru.",
    images: ["https://www.creatorsaquarium.com/images/scapes/moss-mountain-planted-aquascape.jpg"],
  },
  other: {
    "geo.region": "IN-KA",
    "geo.placename": "Bengaluru",
    "geo.position": "12.9716;77.5946",
    ICBM: "12.9716, 77.5946",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getLocalBusinessSchema();

  return (
    <html lang="en" className={`${foundationDisplay.variable} ${plusJakarta.variable}`}>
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
            <main className="flex-grow pt-[72px] pb-16 md:pb-0">{children}</main>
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
