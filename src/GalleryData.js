// Photographs and videos shown on the site.
// Put files in /public/images or /public/videos and add a line here.
// w and h are the photo's pixel size; they stop the page jumping as it loads.

export const GALLERY_FILTERS = ["All", "Sand", "Blue metal", "Bricks", "Steel", "Our business"];

export const PHOTOS = [
  { src: "/images/river%20sandkh.jpeg", caption: "River sand delivered to a street-side site", group: "Sand", w: 1200, h: 1600 },
  { src: "/images/VIP%20bricks.jpeg", caption: "VIP bricks", group: "Bricks", w: 1600, h: 1200 },
  { src: "/images/steelkh.jpeg", caption: "Steel in stock", group: "Steel", w: 1600, h: 1200 },
  { src: "/images/blue-metal.jpg", caption: "Blue metal aggregate", group: "Blue metal", w: 750, h: 1000 },
  { src: "/images/officekh.png", caption: "Our office", group: "Our business", w: 1448, h: 1086 },
  { src: "/images/VSP%20bricks.jpeg", caption: "VSP bricks", group: "Bricks", w: 1200, h: 1600 },
  { src: "/images/filling%20sandkh.jpeg", caption: "Filling sand", group: "Sand", w: 1280, h: 720 },
  { src: "/images/awardkh.jpeg", caption: "Best Supplier Award from Kairo, 2023", group: "Our business", w: 1600, h: 1564 },
  { src: "/images/GAK%20bricks.jpeg", caption: "GAK bricks", group: "Bricks", w: 1599, h: 899 },
  { src: "/images/m-sand.jpg", caption: "M-Sand", group: "Sand", w: 480, h: 480 },
  { src: "/images/VEL%20bricks.jpeg", caption: "VEL bricks", group: "Bricks", w: 900, h: 1600 },
  { src: "/images/CBF%20bricks.jpeg", caption: "CBF bricks", group: "Bricks", w: 1599, h: 899 },
  { src: "/images/HARI%20bricks.jpeg", caption: "HARI bricks", group: "Bricks", w: 1599, h: 822 },
  { src: "/images/SLB%20bricks.jpeg", caption: "SLB bricks", group: "Bricks", w: 1600, h: 822 },
  { src: "/images/bricks.jpg", caption: "Stacked bricks", group: "Bricks", w: 500, h: 500 },
  { src: "/images/fiiling%20sandkh2.jpeg", caption: "Filling sand in the yard", group: "Sand", w: 1599, h: 899 },
  { src: "/images/filling%20sandkh3.jpeg", caption: "Filling sand with stone", group: "Sand", w: 1599, h: 899 },
  { src: "/images/filling%20sandkh4.jpeg", caption: "Filling sand, close up", group: "Sand", w: 720, h: 1600 },
  { src: "/images/filling%20sand.jpg", caption: "Filling sand on site", group: "Sand", w: 516, h: 387 },
];

// Note: keep "&" as a plain "&" in file paths. "%26" does not load in Vite.
export const DELIVERY_VIDEOS = [
  { src: "/videos/loading%20&%20delivery%201.mp4", caption: "River sand delivery" },
  { src: "/videos/videokh2.mp4", caption: "Unloading sand on site" },
];
