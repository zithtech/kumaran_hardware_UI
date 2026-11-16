// ======================================================================
//  KUMARAN HARDWARES - SITE CONTENT
//  Edit this file to update the website. Leave a value as "" and the
//  site shows a clear "to be added" placeholder instead of inventing it.
// ======================================================================

export const COMPANY = {
  name: "Kumaran Hardwares",
  tagline: "Building Materials Supplier & Construction Industry Network",
  owner: "Thangarajan Natarajan",
  ownerRole: "Founder & Business Owner",
  ownerPhoto: "/owner%20kumaran.jpg", // file in /public (rename to owner.jpg later if you like)
  experienceYears: 15,
  city: "Valasaravakkam, Chennai",

  // ---- Fill these in with verified company details ----
address: "No. 94, 6th Street, Radha Avenue, West Kamakoti Nagar, Valasaravakkam, Chennai, Tamil Nadu – 600087",
phone: "+91 99411 70688",
whatsapp: "919941170688",
email: "",
hours: "Monday to Sunday, 8:00 AM to 9:00 PM",
mapsQuery: "No. 94, 6th Street, Radha Avenue, West Kamakoti Nagar, Valasaravakkam, Chennai, Tamil Nadu 600087",
};

export const PRODUCTS = [
  {
    slug: "river-sand",
    name: "River Sand",
    tag: "Natural Construction Sand",
    image: "/images/river-sand.jpg",

    short:
      "Naturally occurring sand for suitable building and construction applications.",

    details:
      "River sand is a naturally occurring construction material used in a range of building applications. Its suitability depends on the intended work and the quality and grading of the supplied material. Contact Kumaran Hardwares to discuss your project requirements.",

    uses: [
      "General building and construction work",
      "Concrete and mortar applications, where suitable",
      "Masonry and other building work"
    ],

    highlights: [
      "Natural sand material",
      "Used in different building applications",
      "Application depends on material suitability"
    ],

    selectionNote:
      "Tell us whether you need river sand for concrete, mortar, masonry or another application. We can discuss the material requirements with you.",

    productType: "Natural sand",
    grades: "To be confirmed on enquiry",
    availability: "Confirm with our team",
    pricing: "Quotation on enquiry"
  },

  {
    slug: "m-sand",
    name: "M-Sand",
    tag: "Manufactured Construction Sand",
    image: "/images/m-sand.jpg",

    short:
      "Manufactured sand produced by crushing stone for suitable construction applications.",

    details:
      "M-Sand, also known as manufactured sand, is produced by crushing and processing stone. It is used as an alternative to natural sand in suitable construction applications. The appropriate grade depends on the work being carried out.",

    uses: [
      "Concrete production",
      "Masonry work",
      "Plastering, where the supplied grade is suitable",
      "Other suitable construction applications"
    ],

    highlights: [
      "Produced from crushed stone",
      "Manufactured construction sand",
      "Different applications require suitable grades"
    ],

    selectionNote:
      "Let us know whether your requirement is for concrete, masonry, plastering or another application so the suitable material can be discussed.",

    productType: "Manufactured stone sand",
    grades: "To be confirmed on enquiry",
    availability: "Confirm with our team",
    pricing: "Quotation on enquiry"
  },

  {
    slug: "blue-metal",
    name: "Blue Metal",
    tag: "Crushed Stone Aggregate",
    image: "/images/blue-metal.jpg",

    short:
      "Crushed stone aggregate for concrete, foundations, roadwork and civil construction.",

    details:
      "Blue metal is a crushed stone aggregate used in building, infrastructure and civil construction projects. Different aggregate sizes may be suitable for different applications, so the required size should be confirmed before ordering.",

    uses: [
      "Concrete production",
      "Building foundations",
      "Road construction and related work",
      "General civil construction applications"
    ],

    highlights: [
      "Crushed stone aggregate",
      "Used in building and infrastructure work",
      "Required size depends on the application"
    ],

    selectionNote:
      "Tell us whether you need blue metal for concrete, foundation work, roadwork or another application. Please confirm the required aggregate size when enquiring.",

    productType: "Crushed stone aggregate",
    grades: "Sizes and grades to be confirmed on enquiry",
    availability: "Confirm with our team",
    pricing: "Quotation on enquiry"
  }
];


// Client success stories, exactly as supplied by the business.
//  - materials:   materials supplied to this client
//  - connections: business connections shared by the business
//  - additional:  additional / potential connections (NOT confirmed partnerships)
export const CLIENTS = [
  {
    name: "Kairo Constructions",
    image: "/images/kairo-project.jpg",
    location: "Chennai",
    website: "https://kairoconstructions.com/",
    materials: ["River Sand", "M-Sand", "Blue Metal"],
    connections: [
      "Kairo Constructions",
      "Home First Properties",
      "Nova Construction"
    ]
  },
  {
    name: "MK Builders & Developers",
    image: "/images/mk-builders-project.jpg",
    location: "Hyderabad",
    materials: ["M-Sand", "River Sand", "Blue Metal"],
    connections: [
      "MK Construction",
      "Kathavarayan Civil Contractor",
      "Ram Kumar Builder"
    ]
  },
  {
    name: "Shanmugam Builders",
    image: "/images/shanmugam-project.jpg",
    location: "",
    materials: ["M-Sand", "River Sand", "Blue Metal"],
    connections: [
      "Shanmugam Builders",
      "Babu Civil Contractor",
      "Harshini Builder"
    ]
  }
];

// icon names are mapped to lucide icons in App.jsx
export const NETWORK = [
  { name: "Architects", icon: "Ruler", text: "Design professionals for planning your project." },
  { name: "Civil Contractors", icon: "HardHat", text: "Site teams who turn plans into buildings." },
  { name: "TMT Steel Suppliers", icon: "Hammer", text: "Reinforcement steel for structural work." },
  { name: "Cement Suppliers", icon: "Package", text: "Cement for concrete, mortar and plaster." },
  { name: "Brick Suppliers", icon: "Boxes", text: "Bricks for walls and masonry." },
  { name: "Plumbers", icon: "Droplets", text: "Water supply and drainage work." },
  { name: "Electricians", icon: "Zap", text: "Wiring and electrical installation." },
  { name: "Pest Control Services", icon: "Bug", text: "Protection for new and existing buildings." },
  { name: "Painting Contractors", icon: "Paintbrush", text: "Finishing and painting services." },
  { name: "Tiles & Marble Suppliers", icon: "LayoutGrid", text: "Flooring and wall finishes." },
];

// Add real photographs to /public/images and update captions here.
export const GALLERY = [
  {
    src: "/images/river-sand.jpg",
    caption: "Natural River Sand"
  },
  {
    src: "/images/m-sand.jpg",
    caption: "Manufactured M-Sand"
  },
  {
    src: "/images/blue-metal.jpg",
    caption: "Blue Metal Aggregates"
  },
  {
    src: "/images/material-stockyard.jpg",
    caption: "Material Stockyard"
  },
  {
    src: "/images/loading-delivery.jpg",
    caption: "Loading and Delivery"
  },
  {
    src: "/images/construction-site.jpg",
    caption: "Construction Site"
  }
];