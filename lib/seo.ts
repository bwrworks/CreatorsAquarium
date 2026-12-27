import { BRAND, BENGALURU_LOCALITIES } from "./constants";

export const BASE_URL = "https://www.creatorsaquarium.com";

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}${item.url}`,
    })),
  };
}

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    name: BRAND.name,
    alternateName: ["Creators Aquarium Bengaluru", "Creators Aquarium Care"],
    description: BRAND.heroDescription,
    url: BASE_URL,
    telephone: BRAND.phone,
    email: BRAND.email,
    image: `${BASE_URL}/images/scapes/moss-mountain-planted-aquascape.jpg`,
    logo: `${BASE_URL}/brand/icon.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kammanahalli",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "13.0150",
      longitude: "77.6380",
    },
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
        opens: "09:00",
        closes: "19:30",
      },
    ],
    priceRange: "₹1,000 - Custom Quote",
    areaServed: BENGALURU_LOCALITIES.filter((l) => l !== "Other Bengaluru Area").map((locality) => ({
      "@type": "AdministrativeArea",
      name: `${locality}, Bengaluru`,
    })),
    knowsAbout: [
      "Custom Aquarium Design & Sourcing",
      "Custom Aquarium Cabinet Fabrication",
      "Aquarium Installation & Commissioning",
      "Aquarium Maintenance & Water Testing",
      "Fish Tank Cleaning Bengaluru",
      "Nature Aquariums & Aquascaping",
      "Planted Aquarium Botanical Care",
      "Marine Fish Saltwater Systems",
      "Aquarium Relocation & Safe Moving",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Custom Aquariums & Aquarium Maintenance Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Aquarium Design, Setup & Commissioning",
            description:
              "Turnkey custom aquarium design, sourcing, stand fabrication, plumbing, and commissioning from 1 ft to 6 ft across North & East Bengaluru. Transportation extra.",
            url: `${BASE_URL}/setup`,
          },
          price: "2999",
          priceCurrency: "INR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Aquarium Routine Maintenance & Cleaning",
            description:
              "Scheduled partial water changes, filter maintenance, glass detailing, and water testing across North & East Bengaluru. Transportation extra. Deep cleaning from ₹2,000 + transportation.",
            url: `${BASE_URL}/maintenance`,
          },
          price: "1000",
          priceCurrency: "INR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Planted Aquarium Care & Replanting",
            description:
              "Specialist botanical trimming, replanting, CO2 system tuning, fertilizer management, and algae control in North & East Bengaluru. Transportation extra.",
            url: `${BASE_URL}/maintenance`,
          },
          price: "2999",
          priceCurrency: "INR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Marine Fish Saltwater Care",
            description:
              "Optical salinity calibration, protein skimmer maintenance, and sump hygiene across North & East Bengaluru. Transportation extra.",
            url: `${BASE_URL}/maintenance`,
          },
          price: "2499",
          priceCurrency: "INR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Aquarium Relocation & Safe Shifting",
            description:
              "Safe tank shifting across Bengaluru with aerated livestock transit containers and biological media preservation. Transportation extra.",
            url: `${BASE_URL}/maintenance#relocation`,
          },
          price: "1999",
          priceCurrency: "INR",
        },
      ],
    },
  };
}
