export const productCategories = [
  "all",
  "roofing-sheets",
  "steel-products",
  "accessories",
] as const;

export type ProductCategory = (typeof productCategories)[number];
export type ProductCategoryId = Exclude<ProductCategory, "all">;

export const categoryLabels: Record<ProductCategory, string> = {
  all: "All Products",
  "roofing-sheets": "Roofing Sheets",
  "steel-products": "Steel Products",
  accessories: "Accessories",
};

export type ProductSpec = {
  label: string;
  value: string;
};

export type Product = {
  slug: string;
  name: string;
  category: ProductCategoryId;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  specs?: ProductSpec[];
  note?: string;
};

export type TileSpanColor = {
  name: string;
  hex: string;
};

export const tileSpanColors: TileSpanColor[] = [
  { name: "Terra Cotta", hex: "#B5532F" },
  { name: "Blue", hex: "#1F4E8C" },
  { name: "Brown", hex: "#6B4226" },
  { name: "Gray", hex: "#7A7F87" },
  { name: "Green", hex: "#2F6B4F" },
  { name: "Red", hex: "#B3262E" },
  { name: "White", hex: "#F2F2F0" },
  { name: "Beige", hex: "#D8C3A5" },
  { name: "Foam Green", hex: "#7FB29B" },
];

export const featuredTileSpan = {
  slug: "tile-span-roofing",
  eyebrow: "Featured Product",
  headline: "Classic Tile Appeal. Modern Metal Performance.",
  description:
    "Meet Tile Span Roofing — a tile-inspired metal roof profile that brings a classic roofline look together with the clean lines of modern metal roofing. Available in two published thicknesses, long-span lengths, and nine advertised colors.",
  thickness: "0.4 mm and 0.5 mm",
  length: "1–60 feet",
  overallWidth: "approx. 108 cm",
  effectiveWidth: "approx. 97 cm",
  colorCount: 9,
  image: "/images/featured/tile-span-texture.jpg",
  imageAlt:
    "Terracotta-toned clay roof tile pattern used as an illustrative tile-profile reference",
  notice:
    "Colors and lengths shown are for reference. Availability of colors and sizes may vary — please confirm your exact requirements with our team.",
  swatchNote: "Swatches are visual references only; actual finishes may vary.",
};

export const products: Product[] = [
  {
    slug: "rib-type-long-span-roofing",
    name: "Rib-Type / Long Span Roofing",
    category: "roofing-sheets",
    shortDescription:
      "Long-span ribbed roofing sheets formed to your project's required length and profile.",
    description:
      "A clean, linear roofing profile suited to residential and commercial projects. Jacob's Roofing supplies and customizes rib-type and long-span roofing — inquire about available gauges, colors, and lengths for your project.",
    image: "/images/products/rib-type-long-span.jpg",
    imageAlt:
      "Blue-gray ribbed long span metal roofing profile (illustrative reference photo)",
    highlights: [
      "Custom-formed lengths for your project",
      "For residential and commercial roofs",
      "Color options available — inquire with our team",
    ],
    note: "Photo is an illustrative reference. Ask us about available profiles, colors, and gauges.",
  },
  {
    slug: "tile-span-roofing",
    name: "Tile Span Roofing",
    category: "roofing-sheets",
    shortDescription:
      "Tile-inspired metal roofing with published 0.4 mm and 0.5 mm thickness options and nine advertised colors.",
    description:
      "Tile Span Roofing brings a classic tile profile to modern metal roofing. Available in 0.4 mm and 0.5 mm thicknesses, lengths from 1 to 60 feet, and nine advertised colors. Confirm exact color and length availability with our team for your project.",
    image: "/images/products/tile-span.jpg",
    imageAlt:
      "Close-up of a wavy tile-profile metal roof panel (illustrative reference photo)",
    highlights: [
      "Tile-inspired appearance",
      "0.4 mm and 0.5 mm thickness options",
      "Lengths from 1 to 60 feet",
      "Nine advertised colors",
    ],
    specs: [
      { label: "Thickness", value: "0.4 mm and 0.5 mm" },
      { label: "Length", value: "1–60 feet" },
      { label: "Overall width", value: "Approx. 108 cm" },
      { label: "Effective width", value: "Approx. 97 cm" },
      {
        label: "Advertised colors",
        value:
          "Terra Cotta, Blue, Brown, Gray, Green, Red, White, Beige, Foam Green",
      },
    ],
    note: "Color and length availability may vary — confirm your requirements with our team.",
  },
  {
    slug: "corrugated-roofing-sheets",
    name: "Corrugated Roofing Sheets",
    category: "roofing-sheets",
    shortDescription:
      "Classic corrugated metal roofing sheets for residential and commercial applications.",
    description:
      "Corrugated roofing sheets with the familiar wavy profile, supplied for residential and commercial projects. Inquire with our team about available gauges, colors, and lengths for your requirements.",
    image: "/images/products/corrugated-roofing-sheets.jpg",
    imageAlt:
      "Close-up of corrugated metal roofing sheet ridges (illustrative reference photo)",
    highlights: [
      "Classic corrugated profile",
      "Residential and commercial applications",
      "Available options upon inquiry",
    ],
    note: "Photo is an illustrative reference. Actual profile and finish may vary.",
  },
  {
    slug: "plain-sheets",
    name: "Plain Sheets",
    category: "roofing-sheets",
    shortDescription:
      "Flat metal sheets for fabrication, flashing, and general construction needs.",
    description:
      "Plain metal sheets that can be cut and formed for a variety of roofing and construction applications. Inquire about available gauges and dimensions for your specific requirement.",
    image: "/images/products/plain-sheets.jpg",
    imageAlt: "Flat brushed metal sheet surface (illustrative reference photo)",
    highlights: [
      "Flat metal sheet material",
      "For fabrication and construction use",
      "Inquire about available gauges and sizes",
    ],
    note: "Photo is an illustrative reference. Confirm material and dimensions with our team.",
  },
  {
    slug: "steel-decking",
    name: "Steel Decking",
    category: "steel-products",
    shortDescription:
      "Structural steel decking supplied for commercial and industrial construction projects.",
    description:
      "Steel decking for commercial and industrial building projects in Orani, Bataan and surrounding areas. Talk to our team about specifications and quantities needed for your project.",
    image: "/images/products/steel-decking.jpg",
    imageAlt:
      "Steel beams and roof decking in a modern construction project (illustrative reference photo)",
    highlights: [
      "For commercial and industrial projects",
      "Project quantity inquiries welcome",
    ],
    note: "Photo is an illustrative reference. Inquire for available specifications.",
  },
  {
    slug: "spandrel-4-inches",
    name: "Spandrel 4 inches",
    category: "steel-products",
    shortDescription:
      "Four-inch metal spandrel profiles for facade and architectural cladding applications.",
    description:
      "Four-inch spandrel profiles for building facade applications. Ask our team about available profiles, finishes, and lengths for your architectural project.",
    image: "/images/products/spandrel-4.jpg",
    imageAlt:
      "Close-up of a modern metal panel facade (illustrative reference photo)",
    highlights: [
      "4-inch profile",
      "For facade and cladding applications",
      "Inquire for available finishes and lengths",
    ],
    note: "Photo is an illustrative reference. Confirm profile details with our team.",
  },
  {
    slug: "spandrel-6-inches",
    name: "Spandrel 6 inches",
    category: "steel-products",
    shortDescription:
      "Six-inch metal spandrel profiles for building facades and architectural detailing.",
    description:
      "Six-inch spandrel profiles for architectural facade applications. Coordinate with our team for available profiles, finishes, and lengths suited to your project.",
    image: "/images/products/spandrel-6.jpg",
    imageAlt:
      "Curved modern building facade with metal panels (illustrative reference photo)",
    highlights: [
      "6-inch profile",
      "For facade and architectural applications",
      "Inquire for available finishes and lengths",
    ],
    note: "Photo is an illustrative reference. Confirm profile details with our team.",
  },
  {
    slug: "metal-cladding",
    name: "Metal Cladding",
    category: "steel-products",
    shortDescription:
      "Metal cladding panels for walls, facades, and commercial building exteriors.",
    description:
      "Metal cladding for walls, facades, and building exteriors. Our team can help you inquire about profiles, finishes, and quantities for residential or commercial projects.",
    image: "/images/products/metal-cladding.jpg",
    imageAlt:
      "Modern apartment building with metallic facade panels (illustrative reference photo)",
    highlights: [
      "For walls and building facades",
      "Residential and commercial inquiries welcome",
    ],
    note: "Photo is an illustrative reference. Actual panel profile and finish may vary.",
  },
  {
    slug: "metal-door-jamb",
    name: "Metal Door Jamb",
    category: "steel-products",
    shortDescription:
      "Metal door jambs for door openings in residential and commercial construction.",
    description:
      "Metal door jambs fabricated to suit your project's openings. Coordinate with our team for the dimensions and specifications you need.",
    image: "/images/products/metal-door-jamb.jpg",
    imageAlt:
      "Modern industrial building with a metal door opening (illustrative reference photo)",
    highlights: [
      "Made to suit your project's openings",
      "For residential and commercial builds",
    ],
    note: "Photo is an illustrative reference. Inquire for fabrication details.",
  },
  {
    slug: "gutters",
    name: "Gutters",
    category: "accessories",
    shortDescription:
      "Roof gutters formed to direct rainwater away from the building.",
    description:
      "Gutters for your roofline to help manage rainwater runoff. Inquire about available profiles and lengths for your residential or commercial project.",
    image: "/images/products/gutters.jpg",
    imageAlt: "K-style rain gutter piece (illustrative reference photo)",
    highlights: [
      "Formed for your roofline",
      "For residential and commercial roofs",
      "Inquire about profiles and lengths",
    ],
    note: "Photo is an illustrative reference. Confirm available profiles with our team.",
  },
  {
    slug: "flashing",
    name: "Flashing",
    category: "accessories",
    shortDescription:
      "Roof flashing formed for roof edges, joints, and transitions.",
    description:
      "Flashing pieces formed to fit roof edges, valleys, walls, and other transitions. Talk to our team about the dimensions and shape needed for your project.",
    image: "/images/products/flashing.jpg",
    imageAlt:
      "Roof flashing installed along a tiled roof junction (illustrative reference photo)",
    highlights: [
      "Formed for roof edges and transitions",
      "Custom dimensions upon inquiry",
    ],
    note: "Photo is an illustrative reference. Inquire for available shapes and finishes.",
  },
  {
    slug: "ridge-roll",
    name: "Ridge Roll",
    category: "accessories",
    shortDescription:
      "Metal ridge rolls for finishing and capping roof ridges.",
    description:
      "Ridge roll caps for a clean, finished roof ridge. Inquire with our team about available profiles, finishes, and lengths for your project.",
    image: "/images/products/ridge-roll.jpg",
    imageAlt:
      "Modern house with a standing seam metal roof showing the gable ridge (illustrative reference photo)",
    highlights: [
      "For finishing roof ridges",
      "Inquire about profiles, finishes, and lengths",
    ],
    note: "Photo is an illustrative reference. Confirm available profiles with our team.",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(category: ProductCategory) {
  return category === "all"
    ? products
    : products.filter((product) => product.category === category);
}
