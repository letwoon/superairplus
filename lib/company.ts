export const company = {
  name: "Super Airplus Engineering Sdn Bhd",
  shortName: "Super Airplus",
  regNo: "202501006625 (1608039-D)",
  phone: "019-688 8321",
  phoneHref: "tel:+60196888321",
  email: "superairplus@gmail.com",
  facebook: "https://www.facebook.com/superairplus",
  address: "No. 82, 82A, 82B, Jalan Sentral 28, Taman Nusa Sentral, 79100 Iskandar Puteri, Johor",
};

/** WhatsApp chat link with a pre-filled message (the message is translated per language in lib/i18n.ts). */
export const whatsappHref = (message: string) =>
  "https://wa.me/60196888321?text=" + encodeURIComponent(message);

export const mapHref =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(company.address);

// Titles and descriptions for each service are in lib/i18n.ts, keyed by id.
export const services = [
  { id: "install", image: "/photos/install1.jpg" },
  { id: "maintenance", image: "/photos/cassette.jpg" },
  { id: "repair", image: "/photos/indoor.jpg" },
  { id: "wholesale", image: "/photos/units.jpg" },
  { id: "ventilation", image: "/photos/duct2.jpg" },
] as const;

export type ServiceId = (typeof services)[number]["id"];

export const brands = [
  { name: "Daikin", file: "daikin" },
  { name: "Panasonic", file: "panasonic" },
  { name: "Mitsubishi Electric", file: "mitsubishi" },
  { name: "Acson", file: "acson" },
  { name: "Midea", file: "midea" },
  { name: "Hisense", file: "hisense" },
];

// Confirm with the client that each of these may be named publicly.
export const projects = [
  { name: "ZUS Coffee", image: "/photos/zus.jpg" },
  { name: "FamilyMart", image: "/photos/familymart.jpg" },
  { name: "ICBC", image: "/photos/icbc.jpg" },
  { name: "Marlborough College Malaysia", image: "/photos/marl.jpg" },
  { name: "Forest City", image: "/photos/forest.jpg" },
  { name: "Caltex Nusa Sentral", image: "/photos/caltex.jpg" },
];
