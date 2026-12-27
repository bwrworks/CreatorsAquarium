export const BRAND = {
  name: "Creators Aquarium",
  tagline: "Where Oceans Meet Nature",
  businessSubtitle: "Custom Aquarium Design, Setup & Maintenance",
  heroDescription:
    "We design, source, build, and install custom aquariums from 1 ft to 6 ft, with scheduled maintenance and water parameter logs across North & East Bengaluru.",
  phone: "+91 9206336482",
  phoneDisplay: "+91 92063 36482",
  whatsappNumber: "919206336482",
  email: "contact@creatorsaquarium.com",
  city: "Kammanahalli, Bengaluru, Karnataka, India",
  address: "Kammanahalli, Bengaluru, Karnataka",
  hours: "Monday – Sunday: 9:00 AM – 7:30 PM",
};

// Based in Kammanahalli; on-site service within a 15 km radius
// covering North & East Bengaluru.
export const SERVICE_AREA = {
  base: "Kammanahalli",
  radiusKm: 15,
  summary:
    "Serving North & East Bengaluru — Kammanahalli, Kalyan Nagar, Hebbal, Hennur, Thanisandra, Whitefield, Indiranagar and nearby areas within 15 km.",
};

// Main hubs shown in visible copy (full list stays in forms/schema).
export const SERVICE_HUBS = [
  "Kammanahalli",
  "Kalyan Nagar",
  "Hebbal",
  "Hennur",
  "Thanisandra",
  "Yelahanka",
  "Indiranagar",
  "KR Puram",
  "Whitefield",
  "Marathahalli",
  "Koramangala",
  "HSR Layout",
];

// Every locality within 15 km of Kammanahalli — used for the booking
// form dropdowns and LocalBusiness schema areaServed.
export const BENGALURU_LOCALITIES = [
  "Kammanahalli",
  "Kalyan Nagar",
  "HRBR Layout",
  "Banaswadi",
  "Horamavu",
  "Hennur",
  "Kothanur",
  "Thanisandra",
  "Nagavara",
  "Hebbal",
  "Jakkur",
  "Sahakara Nagar",
  "RT Nagar",
  "Sanjay Nagar",
  "Yelahanka",
  "Manyata Tech Park",
  "Bagalur",
  "Lingarajapuram",
  "Cox Town",
  "Frazer Town",
  "Ulsoor",
  "Indiranagar",
  "CV Raman Nagar",
  "KR Puram",
  "Ramamurthy Nagar",
  "Mahadevapura",
  "Whitefield",
  "Marathahalli",
  "Old Airport Road",
  "Domlur",
  "HAL",
  "Bellandur",
  "Sarjapur Road",
  "HSR Layout",
  "Koramangala",
  "MG Road",
  "Shivajinagar",
  "Malleshwaram",
  "Other Bengaluru Area",
];

export function getWhatsAppUrl(message?: string): string {
  const defaultText =
    "Hi Creators Aquarium, I would like to inquire about custom aquarium design, setup, or maintenance in Bengaluru.";
  const text = encodeURIComponent(message || defaultText);
  return `https://wa.me/${BRAND.whatsappNumber}?text=${text}`;
}
