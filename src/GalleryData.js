// All content for the OUR GALLERY section.
// Every path points to a file in /public/images or /public/videos.

export const GALLERY_CATEGORIES = [
  /* 1. SAND COLLECTION */
  {
    id: "sand",
    title: "Sand Collection",
    short: "M-Sand, River Sand and F-Sand for every construction need.",
    description:
      "Explore our sand varieties. Open any variety to see its photographs, key benefits and recommended uses.",
    layout: "varieties",
    tags: ["M-Sand", "River Sand", "F-Sand"],
    cover: { src: "/images/river%20sandkh.jpeg", caption: "River Sand", type: "image" },
    groups: [
      {
        slug: "m-sand",
        name: "M-Sand",
        subtitle: "Manufactured Sand",
        description:
          "M-Sand is a quality construction material manufactured by crushing and processing hard granite stones. It is a reliable alternative to natural river sand and is widely used in modern construction.",
        benefits: [
          "Suitable for concrete and RCC works.",
          "Consistent particle size and quality.",
          "Supports strong and durable construction.",
          "Ideal for masonry and general building applications.",
        ],
        recommended: "Concrete work, foundations, columns, beams and masonry.",
        enquiry: "M-Sand",
        items: [{ src: "/images/m-sand.jpg", caption: "M-Sand", type: "image" }],
      },
      {
        slug: "river-sand",
        name: "River Sand",
        subtitle: "Natural Sand",
        description:
          "River Sand is naturally sourced sand selected for suitable construction applications. Its natural grain structure and smooth texture make it a popular choice for various building requirements.",
        benefits: [
          "Naturally occurring sand.",
          "Smooth texture and natural grain structure.",
          "Suitable for various construction applications.",
          "Useful for masonry and concrete preparation, depending on quality and grading.",
        ],
        recommended: "Masonry, concrete preparation and general construction work.",
        enquiry: "River Sand",
        items: [
          { src: "/images/river%20sandkh.jpeg", caption: "River Sand", type: "image" },
        ],
      },
      {
        slug: "f-sand",
        name: "F-Sand",
        subtitle: "Filling Sand",
        description:
          "F-Sand is used for filling, levelling and preparing construction sites. It helps create an even and stable base before carrying out further construction activities.",
        benefits: [
          "Suitable for site filling and levelling.",
          "Helps prepare construction ground.",
          "Useful for foundation and land preparation.",
          "Supports a more even working surface.",
        ],
        enquiry: "Filling Sand",
        cover: {
          src: "/images/filling%20sand.jpg",
          caption: "F-Sand (Filling Sand)",
          type: "image",
        },
        items: [
          { src: "/images/fiiling%20sandkh2.jpeg", caption: "F-Sand (Filling Sand) - View 1", type: "image" },
          { src: "/images/filling%20sandkh.jpeg", caption: "F-Sand (Filling Sand) - View 2", type: "image" },
          { src: "/images/filling%20sandkh3.jpeg", caption: "F-Sand (Filling Sand) - View 3", type: "image" },
          { src: "/images/filling%20sandkh4.jpeg", caption: "F-Sand (Filling Sand) - View 4", type: "image" },
        ],
      },
    ],
  },

  /* 2. BRICK COLLECTION */
  {
    id: "bricks",
    title: "Brick Collection",
    short: "Seven brick varieties available through Kumaran Hardwares.",
    description:
      "Explore the brick varieties available through Kumaran Hardwares. Contact our team for specifications, availability and quantities.",
    layout: "varieties",
    tags: ["SLB", "GAK", "HARI", "VEL", "VIP", "CBF", "VSP"],
    cover: { src: "/images/bricks.jpg", caption: "Bricks", type: "image" },
    groups: [
      {
        slug: "slb",
        name: "SLB Bricks",
        description:
          "SLB is one of the brick varieties available through Kumaran Hardwares. Contact our team to confirm its specifications and suitability for your project.",
        enquiry: "Bricks",
        items: [{ src: "/images/SLB%20bricks.jpeg", caption: "SLB Bricks", type: "image" }],
      },
      {
        slug: "gak",
        name: "GAK Bricks",
        description:
          "GAK bricks are offered as part of our building materials range. Enquire with our team for product specifications and availability.",
        enquiry: "Bricks",
        items: [{ src: "/images/GAK%20bricks.jpeg", caption: "GAK Bricks", type: "image" }],
      },
      {
        slug: "hari",
        name: "HARI Bricks",
        description:
          "Explore HARI bricks for your construction requirements. Contact Kumaran Hardwares to discuss dimensions, specifications and quantities.",
        enquiry: "Bricks",
        items: [{ src: "/images/HARI%20bricks.jpeg", caption: "HARI Bricks", type: "image" }],
      },
      {
        slug: "vel",
        name: "VEL Bricks",
        description:
          "VEL is one of the brick varieties in our catalogue. Contact our team to confirm product details and suitability for your work.",
        enquiry: "Bricks",
        items: [{ src: "/images/VEL%20bricks.jpeg", caption: "VEL Bricks", type: "image" }],
      },
      {
        slug: "vip",
        name: "VIP Bricks",
        description:
          "VIP bricks are available for enquiry through Kumaran Hardwares. Ask our team about specifications, availability and project requirements.",
        enquiry: "Bricks",
        items: [{ src: "/images/VIP%20bricks.jpeg", caption: "VIP Bricks", type: "image" }],
      },
      {
        slug: "cbf",
        name: "CBF Bricks",
        description:
          "Discover the CBF brick variety in our building materials catalogue. Contact us for verified product information and supply details.",
        enquiry: "Bricks",
        items: [{ src: "/images/CBF%20bricks.jpeg", caption: "CBF Bricks", type: "image" }],
      },
      {
        slug: "vsp",
        name: "VSP Bricks",
        description:
          "VSP bricks are included in our brick varieties catalogue. Enquire with our team for specifications, availability and quantity requirements.",
        enquiry: "Bricks",
        items: [{ src: "/images/VSP%20bricks.jpeg", caption: "VSP Bricks", type: "image" }],
      },
    ],
  },

  /* 3. STEEL COLLECTION */
  {
    id: "steel",
    title: "Steel Collection",
    short: "High-quality steel for strong foundations and structures.",
    description: "",
    layout: "showcase",
    tags: ["Steel"],
    cover: { src: "/images/steelkh.jpeg", caption: "Steel", type: "image" },
    groups: [
      {
        slug: "steel",
        name: "Steel",
        description: "",
        benefitsTitle: "",
        benefits: [
          "High-quality steel materials for all construction needs.",
          "Strong, durable, and long-lasting performance.",
          "Ideal for residential and commercial projects.",
          "Reliable materials for strong foundations and structures.",
          "Excellent strength and dependable quality.",
        ],
        enquiry: "Steel",
        items: [{ src: "/images/steelkh.jpeg", caption: "Steel", type: "image" }],
      },
    ],
  },

  /* 4. BLUE METAL */
  {
    id: "blue-metal",
    title: "Blue Metal",
    short: "Crushed stone aggregate for concrete, foundations and roadwork.",
    description: "",
    layout: "showcase",
    tags: ["Blue Metal", "Aggregate"],
    cover: { src: "/images/blue-metal.jpg", caption: "Blue Metal", type: "image" },
    groups: [
      {
        slug: "blue-metal",
        name: "Blue Metal",
        subtitle: "Crushed Stone Aggregate",
        description:
          "Blue metal is a crushed stone aggregate used in building, infrastructure and civil construction projects. Different aggregate sizes may be suitable for different applications, so the required size should be confirmed before ordering.",
        benefitsTitle: "Common Applications",
        benefits: [
          "Concrete production",
          "Building foundations",
          "Road construction and related work",
          "General civil construction applications",
        ],
        enquiry: "Blue Metal",
        items: [{ src: "/images/blue-metal.jpg", caption: "Blue Metal", type: "image" }],
      },
    ],
  },

  /* 5. CEMENT */
  {
    id: "cement",
    title: "Cement Collection",
    short: "UltraTech, Ramco, Dalmia DSP, ACC, Chettinad, Coromandel and Sankar.",
    description:
      "Cement brands available through Kumaran Hardwares. Contact our team for brand, type and quantity details.",
    layout: "cement",
    tags: ["UltraTech", "Ramco", "Dalmia DSP", "ACC", "Chettinad", "Coromandel", "Sankar"],
    cover: { src: "/images/cement-brands/ultratech.webp", caption: "UltraTech Cement", type: "image" },
    groups: [
      {
        slug: "ultratech",
        name: "UltraTech Cement",
        description:
          "UltraTech Cement is a trusted cement brand widely used in residential, commercial and infrastructure construction. It is suitable for a variety of building applications and helps deliver strong, durable structures.",
        benefits: [
          "Reliable strength and durability.",
          "Suitable for different construction needs.",
          "Trusted for residential and commercial projects.",
        ],
        recommended: "House construction, foundations, concrete work and masonry.",
        enquiry: "Cement",
        items: [{ src: "/images/cement-brands/ultratech.webp", caption: "UltraTech Cement", type: "image" }],
      },
      {
        slug: "ramco",
        name: "Ramco Cement",
        description:
          "Ramco Cement is a well-known cement brand used for various construction and building applications. It offers dependable performance for everyday construction requirements.",
        benefits: [
          "Consistent quality.",
          "Suitable for general construction.",
          "Supports durable building work.",
        ],
        recommended: "Concrete work, brickwork, plastering and residential construction.",
        enquiry: "Cement",
        items: [{ src: "/images/cement-brands/ramco.jpg", caption: "Ramco Cement", type: "image" }],
      },
      {
        slug: "dalmia-dsp",
        name: "Dalmia DSP Cement",
        description:
          "Dalmia DSP Cement is designed for construction applications that require strength and dependable performance. It is suitable for building projects ranging from foundations to structural work.",
        benefits: [
          "Designed for strength and durability.",
          "Suitable for structural applications.",
          "Reliable construction performance.",
        ],
        recommended: "Foundations, RCC work, columns, beams and slabs.",
        enquiry: "Cement",
        items: [{ src: "/images/cement-brands/dalmia-dsp.png", caption: "Dalmia DSP Cement", type: "image" }],
      },
      {
        slug: "acc",
        name: "ACC Cement",
        description:
          "ACC Cement is an established cement brand used across residential and commercial construction projects. It provides dependable performance for a range of building requirements.",
        benefits: [
          "Trusted cement brand.",
          "Suitable for multiple construction applications.",
          "Supports quality building work.",
        ],
        recommended: "Concrete work, masonry, foundations and general construction.",
        enquiry: "Cement",
        items: [{ src: "/images/cement-brands/acc.webp", caption: "ACC Cement", type: "image" }],
      },
      {
        slug: "chettinad",
        name: "Chettinad Cement",
        description:
          "Chettinad Cement is a recognised cement brand offering products for various construction requirements. It is suitable for residential and commercial building projects.",
        benefits: [
          "Consistent construction quality.",
          "Suitable for everyday building applications.",
          "Supports strong and durable structures.",
        ],
        recommended: "House construction, concrete work, plastering and masonry.",
        enquiry: "Cement",
        items: [{ src: "/images/cement-brands/chettinad.png", caption: "Chettinad Cement", type: "image" }],
      },
      {
        slug: "coromandel",
        name: "Coromandel Cement",
        description:
          "Coromandel Cement is a cement brand used for different building and construction applications. It is suitable for customers looking for dependable cement for their construction projects.",
        benefits: [
          "Suitable for general construction.",
          "Reliable building material.",
          "Supports quality construction work.",
        ],
        recommended: "Residential construction, concrete work and masonry.",
        enquiry: "Cement",
        items: [{ src: "/images/cement-brands/coromandel.jpg", caption: "Coromandel Cement", type: "image" }],
      },
      {
        slug: "sankar",
        name: "Sankar Cement",
        description:
          "Sankar Cement is a recognised cement brand used in residential and commercial building projects. It is suitable for a range of construction activities and everyday building requirements.",
        benefits: [
          "Suitable for various construction needs.",
          "Dependable product choice.",
          "Supports durable building work.",
        ],
        recommended: "Concrete work, foundations, masonry and general construction.",
        enquiry: "Cement",
        items: [{ src: "/images/cement-brands/sankar.jpg", caption: "Sankar Cement", type: "image" }],
      },
    ],
  },

  /* 6. AWARDS & OFFICE */
  {
    id: "awards-office",
    title: "Awards & Office",
    short: "Our awards, recognition and our office.",
    description:
      "A look at the recognition we have earned and the office where we serve our customers.",
    layout: "showcase",
    tags: ["Awards", "Recognition", "Office"],
    cover: { src: "/images/awardkh.jpeg", caption: "Awards", type: "image" },
    groups: [
      {
        slug: "awards",
        name: "Awards & Recognition",
        description:
          "At Kumaran Hardwares, we take pride in our achievements and the recognition we have earned through our commitment to quality, customer satisfaction and reliable service. Our awards reflect our dedication, hard work and continuous efforts to serve the construction industry.",
        tagline: "Celebrating Our Achievements. Building Trust Through Quality.",
        items: [{ src: "/images/awardkh.jpeg", caption: "Awards & Recognition", type: "image" }],
      },
      {
        slug: "office",
        name: "Our Office",
        description:
          "Welcome to Kumaran Hardwares, where we are committed to providing quality construction materials and dependable customer service. Our office is the centre of our daily operations, customer interactions and business activities. We strive to make every customer experience professional, friendly and reliable.",
        tagline: "Your Trusted Partner for Quality Construction Materials.",
        items: [{ src: "/images/officekh.png", caption: "Our Office", type: "image" }],
      },
    ],
  },

  /* 7. LOADING & DELIVERY */
  {
    id: "loading-delivery",
    title: "Loading & Delivery",
    short: "Watch our sand loading, handling and delivery operations.",
    description:
      "Watch our videos to get a closer look at our day-to-day loading and delivery operations.",
    sectionTitle: "Our Delivery Operations",
    layout: "videos",
    tags: ["River Sand Delivery", "Sand Delivery"],
    cover: {
      src: "/videos/loading%20%26%20delivery%201.mp4",
      caption: "River Sand Delivery",
      type: "video",
    },
    closing: {
      title: "Reliable Material Supply. Careful Handling. Dependable Delivery.",
      text: "At Kumaran Hardwares, we focus on providing quality construction materials with efficient loading and delivery support. Watch our videos to get a closer look at our day-to-day delivery operations and the service we provide to our customers.",
    },
    groups: [
      {
        slug: "river-sand-delivery",
        portrait: true,
        name: "River Sand Delivery",
        description:
          "Take a look at our River Sand delivery operations, showcasing the careful loading, handling and transportation of natural river sand. From preparing the material to dispatching it for delivery, we focus on maintaining a smooth and organised process to serve our customers' construction requirements.",
        items: [
          {
            src: "/videos/loading%20%26%20delivery%201.mp4",
            caption: "River Sand Delivery",
            type: "video",
          },
        ],
      },
      {
        slug: "sand-delivery",
        name: "Sand Delivery",
        description:
          "Explore our sand delivery process and see how construction sand is handled, loaded and transported. Our team works to ensure proper material handling, organised loading and dependable delivery to customer locations, making the process convenient and hassle-free.",
        items: [{ src: "/videos/videokh2.mp4", caption: "Sand Delivery", type: "video" }],
      },
    ],
  },
];