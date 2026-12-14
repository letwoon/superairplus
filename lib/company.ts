export const company = {
  name: "Super Airplus Engineering Sdn Bhd",
  shortName: "Super Airplus",
  regNo: "202501006625 (1608039-D)",
  phone: "019-688 8321",
  phoneHref: "tel:+60196888321",
  whatsapp:
    "https://wa.me/60196888321?text=" +
    encodeURIComponent("Hi Super Airplus, I would like to ask about your air-conditioning service."),
  email: "superairplus@gmail.com",
  address: "No. 82, 82A, 82B, Jalan Sentral 28, Taman Nusa Sentral, 79100 Iskandar Puteri, Johor",
};

export const mapHref =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(company.address);

export const services = [
  { title: "Supply and installation", text: "Wall-mounted, ceiling cassette, ceiling duct, floor standing and VRV systems.", image: "/photos/install.jpg" },
  { title: "Cleaning and maintenance", text: "Routine servicing of indoor and outdoor units to keep cooling efficient.", image: "/photos/cassette.jpg" },
  { title: "Repair and troubleshooting", text: "Fault finding and repair for residential and commercial units.", image: "/photos/indoor.jpg" },
  { title: "Air-conditioner wholesale", text: "Supply of units from established brands.", image: "/photos/units.jpg" },
  { title: "Ventilation and exhaust", text: "Evaporative air coolers and exhaust systems for restaurants and food courts.", image: "/photos/duct2.jpg" },
];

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
