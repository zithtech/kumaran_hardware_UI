// ======================================================================
//  KUMARAN HARDWARES - SITE CONTENT
//  Edit this file to update the website. No other file needs to change
//  when you add a product, a cement brand, a client or a phone number.
// ======================================================================

export const COMPANY = {
  name: "Kumaran Hardwares",
  owner: "Thangarajan Natarajan",
  ownerRole: "Founder and business owner",
  ownerPhoto: "/images/thangarajan-natarajan.jpg",
  experienceYears: 15,
  city: "Valasaravakkam, Chennai",
  address:
    "No. 94, 6th Street, Radha Avenue, Valasaravakkam, Chennai, Tamil Nadu 600087",

  phone: "+91 99411 70688",
  phone2: "+91 99441 78804",
  whatsapp: "919941170688",
  email: "tngold71@gmail.com",

  hours: "Monday to Sunday, 8:00 AM to 9:00 PM",
  // 24-hour clock, Chennai time. Drives the "Open now" label in the header.
  opens: 8,
  closes: 21,
};

// ======================================================================
//  CATALOGUE
//  slug      unique, used in the shareable link (#material-m-sand)
//  images    files in /public/images (spaces written as %20)
//  fit       "photo" fills the frame, "pack" shows the whole cement bag
//  zoom      optional, crops a phone frame off a photo (1.17 = 17% closer)
//  uses      must come from the USES list below
// ======================================================================

export const CATEGORIES = [
  { id: "sand", name: "Sand", image: "/images/river-sand.jpg" },
  { id: "aggregate", name: "Blue metal", image: "/images/blue-metal.jpg" },
  { id: "bricks", name: "Bricks", image: "/images/bricks.jpg" },
  { id: "steel", name: "Steel", image: "/images/steel.jpg" },
  {
    id: "cement",
    name: "Cement",
    image: "/images/cement-brands/ultratech.webp",
    fit: "pack",
  },
];

export const USES = [
  "Concrete",
  "Masonry",
  "Plastering",
  "Foundations",
  "Reinforcement",
  "Roadwork",
  "Filling and levelling",
];

const brick = (name, image, zoom) => ({
  slug: `${name.toLowerCase()}-bricks`,
  name: `${name} Bricks`,
  category: "bricks",
  type: "Building brick",
  images: [image],
  zoom,
  uses: ["Masonry"],
  short: "Red building brick for walls and masonry.",
  description: `${name} is one of seven brick varieties we supply. Tell us the wall you are building and the quantity, and we will confirm dimensions, specification and availability.`,
  points: ["Wall construction", "Masonry work", "General building construction"],
  bestFor: "Walls and masonry",
});

const cement = (slug, name, image, uses, description, points, bestFor) => ({
  slug: `${slug}-cement`,
  name: `${name} Cement`,
  category: "cement",
  type: "Cement",
  images: [image],
  fit: "pack",
  uses,
  short: bestFor,
  description,
  points,
  bestFor,
});

export const CATALOGUE = [
  {
    slug: "m-sand",
    name: "M-Sand",
    category: "sand",
    type: "Manufactured sand",
    images: ["/images/m-sand.jpg"],
    uses: ["Concrete", "Masonry", "Plastering", "Foundations"],
    short: "Crushed and processed from hard granite, with a consistent particle size.",
    description:
      "M-Sand is made by crushing and processing hard granite stone. It is a reliable alternative to natural river sand and is widely used in modern construction. The right grade depends on the work, so tell us whether it is for concrete, masonry or plastering.",
    points: [
      "Suitable for concrete and RCC work",
      "Consistent particle size and quality",
      "Suits masonry and general building work",
      "For plastering, ask us to confirm the grade",
    ],
    bestFor: "Concrete, foundations, columns, beams and masonry",
  },
  {
    slug: "river-sand",
    name: "River Sand",
    category: "sand",
    type: "Natural sand",
    images: ["/images/river-sand.jpg", "/images/river%20sandkh.jpeg"],
    uses: ["Concrete", "Masonry"],
    short: "Naturally occurring sand with a smooth texture and natural grain.",
    description:
      "River sand is natural sand chosen for its grain structure and smooth texture. Suitability depends on the quality and grading of the load, so tell us the work you have in mind and we will discuss what fits.",
    points: [
      "Naturally occurring sand",
      "Smooth texture and natural grain structure",
      "Used for masonry and concrete, depending on grading",
    ],
    bestFor: "Masonry, concrete preparation and general construction",
  },
  {
    slug: "filling-sand",
    name: "Filling Sand",
    category: "sand",
    type: "F-Sand",
    images: [
      "/images/filling%20sand.jpg",
      "/images/filling%20sandkh.jpeg",
      "/images/fiiling%20sandkh2.jpeg",
      "/images/filling%20sandkh3.jpeg",
      "/images/filling%20sandkh4.jpeg",
    ],
    uses: ["Filling and levelling", "Foundations"],
    short: "For filling, levelling and preparing a site before building starts.",
    description:
      "Filling sand, also called F-Sand, is used to fill, level and prepare a construction site. It creates an even, stable base before further work. Tell us your site location and the quantity you need.",
    points: [
      "Site filling and levelling",
      "Foundation and land preparation",
      "Gives a more even working surface",
    ],
    bestFor: "Land filling, site preparation and levelling",
  },
  {
    slug: "blue-metal",
    name: "Blue Metal",
    category: "aggregate",
    type: "Crushed stone aggregate",
    images: ["/images/blue-metal.jpg"],
    uses: ["Concrete", "Foundations", "Roadwork"],
    short: "Crushed stone for concrete, foundations, roads and civil work.",
    description:
      "Blue metal is a crushed stone aggregate used in building, infrastructure and civil projects. Different sizes suit different work, so please confirm the aggregate size you need when you enquire.",
    points: [
      "Concrete production",
      "Building foundations",
      "Road construction and related work",
      "General civil construction",
    ],
    bestFor: "Concrete, foundations and roadwork",
  },
  brick("SLB", "/images/SLB%20bricks.jpeg", 1.17),
  brick("GAK", "/images/GAK%20bricks.jpeg"),
  brick("HARI", "/images/HARI%20bricks.jpeg", 1.17),
  brick("VEL", "/images/VEL%20bricks.jpeg"),
  brick("VIP", "/images/VIP%20bricks.jpeg"),
  brick("CBF", "/images/CBF%20bricks.jpeg"),
  brick("VSP", "/images/VSP%20bricks.jpeg"),
  {
    slug: "steel",
    name: "Construction Steel",
    category: "steel",
    type: "TMT and construction steel",
    images: ["/images/steel.jpg", "/images/steelkh.jpeg"],
    uses: ["Reinforcement", "Foundations"],
    short: "Reinforcement steel for foundations and structures.",
    description:
      "Construction steel for reinforcement and structural work on residential and commercial projects. Tell us the type, bar size and quantity you need and we will confirm the specification.",
    points: [
      "Concrete reinforcement",
      "Residential and commercial structures",
      "Type, size and specification confirmed with you",
    ],
    bestFor: "RCC reinforcement and building structures",
  },
  cement(
    "ultratech", "UltraTech", "/images/cement-brands/ultratech.webp",
    ["Concrete", "Masonry", "Foundations"],
    "UltraTech is widely used in residential, commercial and infrastructure construction, and suits a broad range of building work.",
    ["Reliable strength and durability", "Suits different construction needs", "Residential and commercial projects"],
    "House construction, foundations, concrete and masonry"
  ),
  cement(
    "ramco", "Ramco", "/images/cement-brands/ramco.jpg",
    ["Concrete", "Masonry", "Plastering"],
    "Ramco is a well-known brand used across construction and building work, with dependable performance for everyday requirements.",
    ["Consistent quality", "Suits general construction", "Supports durable building work"],
    "Concrete, brickwork, plastering and homes"
  ),
  cement(
    "dalmia-dsp", "Dalmia DSP", "/images/cement-brands/dalmia-dsp.png",
    ["Concrete", "Foundations"],
    "Dalmia DSP is designed for work that needs strength and dependable performance, from foundations to structural elements.",
    ["Designed for strength and durability", "Suits structural applications", "Reliable construction performance"],
    "Foundations, RCC work, columns, beams and slabs"
  ),
  cement(
    "acc", "ACC", "/images/cement-brands/acc.webp",
    ["Concrete", "Masonry", "Foundations"],
    "ACC is an established brand used across residential and commercial construction for a range of building requirements.",
    ["Established cement brand", "Suits multiple applications", "Supports quality building work"],
    "Concrete, masonry, foundations and general work"
  ),
  cement(
    "chettinad", "Chettinad", "/images/cement-brands/chettinad.png",
    ["Concrete", "Masonry", "Plastering"],
    "Chettinad is a recognised brand with products for various construction requirements on residential and commercial projects.",
    ["Consistent construction quality", "Suits everyday building work", "Supports strong, durable structures"],
    "House construction, concrete, plastering and masonry"
  ),
  cement(
    "coromandel", "Coromandel", "/images/cement-brands/coromandel.jpg",
    ["Concrete", "Masonry"],
    "Coromandel is used for different building and construction applications where dependable cement is needed.",
    ["Suits general construction", "Reliable building material", "Supports quality construction work"],
    "Residential construction, concrete and masonry"
  ),
  cement(
    "sankar", "Sankar", "/images/cement-brands/sankar.jpg",
    ["Concrete", "Masonry", "Foundations"],
    "Sankar is a recognised brand used in residential and commercial projects and for everyday building requirements.",
    ["Suits various construction needs", "Dependable product choice", "Supports durable building work"],
    "Concrete, foundations, masonry and general work"
  ),
];

// ======================================================================
//  HOW WE WORK - drawing names are the pictures in HowWeWork.jsx
// ======================================================================

export const HOW_WE_WORK = [
  { drawing: "quote", title: "Get our quote", text: "Call, WhatsApp or send the form with what you need." },
  { drawing: "load", title: "We confirm and load", text: "We agree the price, then load your materials at our yard." },
  { drawing: "drive", title: "Our own vehicle sets out", text: "We bring it to you ourselves." },
  { drawing: "arrive", title: "Unloaded at your place", text: "Delivered to your site, ready for work." },
];

// ======================================================================
//  CLIENTS, AWARD AND NETWORK - exactly as supplied by the business
// ======================================================================

// The six materials most builders take from us.
const ALL_MATERIALS = ["M-Sand", "River Sand", "Blue Metal", "Steel", "Bricks", "Cement"];

// Each client gets a card. Without a logo file the card shows a coloured
// badge with the builder's initials; add logo: "/images/your-file.jpg"
// to use a real logo instead.
export const CLIENTS = [
  {
    name: "Kairo Constructions",
    logo: "/images/kairo-project.jpg",
    location: "Chennai",
    website: "https://kairoconstructions.com/",
    materials: ["River Sand", "M-Sand", "Blue Metal", "Steel", "Bricks", "Cement"],
  },
  {
    name: "MK Builders & Developers",
    logo: "/images/mk-builders-project.jpg",
    location: "Chennai",
    materials: ALL_MATERIALS,
  },
  {
    name: "Shanmugam Builders",
    logo: "/images/shanmugam-project.jpg",
    location: "Chennai",
    materials: ALL_MATERIALS,
  },
  { name: "Home First Properties", location: "Chennai", materials: ALL_MATERIALS },
  { name: "Noah Construction", location: "Chennai", materials: ALL_MATERIALS },
  { name: "Ramkumar Builder", location: "Chennai", materials: ALL_MATERIALS },
  { name: "Harshini Builder", location: "Chennai", materials: ALL_MATERIALS },
  { name: "B&B Construction", location: "Chennai", materials: ALL_MATERIALS },
  { name: "Intend Construction", location: "Chennai", materials: ALL_MATERIALS },
  { name: "Room Scapes Property", location: "Chennai", materials: ALL_MATERIALS },
  { name: "Subha Developer", location: "Chennai", materials: ALL_MATERIALS },
];

export const AWARD = {
  title: "Best Supplier Award",
  from: "Kairo",
  date: "25 June 2023",
  image: "/images/awardkh.jpeg",
};

// The list in the About section. Icon names are mapped to lucide icons in App.jsx
export const PROMISES = [
  { icon: "Layers", title: "Everything in one place", text: "Sand, blue metal, bricks, steel and cement." },
  { icon: "BadgeCheck", title: "The right grade for the work", text: "We check what you are building before we quote." },
  { icon: "Truck", title: "Delivered in our own vehicle", text: "From our yard to your site." },
  { icon: "Handshake", title: "Long-term relationships", text: "Dependable materials and straight answers." },
];

// icon names are mapped to lucide icons in App.jsx
export const NETWORK = [
  { name: "Architects", icon: "Ruler" },
  { name: "Civil contractors", icon: "HardHat" },
  { name: "uPVC windows and doors", icon: "AppWindow" },
  { name: "Roofing", icon: "Warehouse" },
  { name: "Scaffolding", icon: "Construction" },
  { name: "Plumbers", icon: "Droplets" },
  { name: "Electricians", icon: "Zap" },
  { name: "Pest control", icon: "Bug" },
  { name: "Painting contractors", icon: "Paintbrush" },
  { name: "Tiles and marble", icon: "LayoutGrid" },
];
