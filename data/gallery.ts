export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  width: number;
  height: number;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "modern-home-exterior",
    src: "/images/gallery/modern-home-exterior.jpg",
    alt: "Modern home exterior with dark roof and stone accents (illustrative reference photo)",
    title: "Modern residential exterior",
    category: "Residential",
    width: 1600,
    height: 900,
  },
  {
    id: "metal-facade-architecture",
    src: "/images/gallery/metal-facade-architecture.jpg",
    alt: "Curved modern building facade with metallic panels (illustrative reference photo)",
    title: "Architectural metal facade",
    category: "Metal Cladding",
    width: 1600,
    height: 2400,
  },
  {
    id: "industrial-metal-roofing",
    src: "/images/gallery/industrial-metal-roofing.jpg",
    alt: "Aerial view of a large industrial complex with metal roofing (illustrative reference photo)",
    title: "Industrial metal roofing",
    category: "Steel Roofing",
    width: 1600,
    height: 1066,
  },
  {
    id: "tile-profile-colors",
    src: "/images/gallery/tile-profile-colors.jpg",
    alt: "Row of painted metal tile-profile roofing panels in several colors (illustrative reference photo)",
    title: "Tile-profile color samples",
    category: "Tile Span",
    width: 1024,
    height: 690,
  },
  {
    id: "steel-roof-framing",
    src: "/images/gallery/steel-roof-framing.jpg",
    alt: "Low-angle view of structural steel roof framing (illustrative reference photo)",
    title: "Steel roof framing",
    category: "Steel Decking",
    width: 1600,
    height: 900,
  },
  {
    id: "steel-structure-construction",
    src: "/images/gallery/steel-structure-construction.jpg",
    alt: "Construction workers erecting a steel building structure with a crane (illustrative reference photo)",
    title: "Steel structure construction",
    category: "Steel Products",
    width: 1600,
    height: 2400,
  },
  {
    id: "rain-gutter-downspout",
    src: "/images/gallery/rain-gutter-downspout.jpg",
    alt: "Rain gutter and downspout on a modern building (illustrative reference photo)",
    title: "Rain gutter & downspout",
    category: "Accessories",
    width: 1280,
    height: 853,
  },
  {
    id: "residential-metal-roof",
    src: "/images/gallery/residential-metal-roof.jpg",
    alt: "Residential house with a light gray metal roof (illustrative reference photo)",
    title: "Residential metal roof",
    category: "Roofing Sheets",
    width: 1600,
    height: 1067,
  },
];
