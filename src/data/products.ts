export type ProductCategory =
  | "Galvanized Tubs"
  | "Steel Planters"
  | "Doorstep Planters"
  | "Color Planters";

export type CategoryFilter = "All" | ProductCategory;

export interface Product {
  id: string;
  title: string;
  category: ProductCategory;
  /**
   * Drop your own product photos into `/public/products/` and update the path below.
   * Recommended aspect ratio: 4:3 (e.g., 1200x900px) on a light neutral background.
   */
  image: string;
  imageAlt: string;
  material: string;
  finish: string;
  dimensions: string;
  shapeUsage: string;
}

export const PRODUCT_CATEGORIES: CategoryFilter[] = [
  "All",
  "Galvanized Tubs",
  "Steel Planters",
  "Doorstep Planters",
  "Color Planters",
];

/**
 * Single source of truth for the Galvanized, Steel & Color Planters catalog.
 * Edit, add, or replace entries here — the `/products` grid and filter tabs update automatically.
 *
 * To swap images with your own workshop photos:
 * 1. Place your image files inside `/public/products/` (e.g. `my-tub.jpg`).
 * 2. Update the `image` field below to `"/products/my-tub.jpg"`.
 */
export const PRODUCTS: Product[] = [
  // --- Galvanized Tubs ---
  {
    id: "gi-01",
    title: "Oval Galvanized Utility & Ice Tub",
    category: "Galvanized Tubs",
    image: "/products/gi-oval-beverage-tub.jpg",
    imageAlt: "Oval galvanized iron tub with riveted side handles",
    material: "Galvanized Iron (GI Sheet)",
    finish: "Raw Spangled Galvanized",
    dimensions: '22" L × 14" W × 9" H (Custom sizes available)',
    shapeUsage: "Oval · Beverage cooling, display & utility",
  },
  {
    id: "gi-02",
    title: "Classic Round Galvanized Wash Tub",
    category: "Galvanized Tubs",
    image: "/products/gi-round-wash-tub.jpg",
    imageAlt: "Round galvanized iron tub with rolled top rim and twin handles",
    material: "Galvanized Iron (GI Sheet)",
    finish: "Unpainted Raw Galvanized",
    dimensions: '18" Dia × 11" H (14"–24" bulk range)',
    shapeUsage: "Round · Garden, utility & retail display",
  },
  {
    id: "gi-03",
    title: "Embossed Oval Garden Tub (With Side Handles)",
    category: "Galvanized Tubs",
    image: "/products/gi-embossed-oval-tub.svg",
    imageAlt: "Embossed ribbed oval galvanized iron garden tub with riveted side handles",
    material: "Galvanized Iron (GI)",
    finish: "Ribbed Galvanized",
    dimensions: '22" L × 13" W × 10" H',
    shapeUsage: "Oval Ribbed · Patio, floral display & ice tub",
  },

  // --- Steel Planters ---
  {
    id: "sp-01",
    title: "Seamless Cylinder Steel Planter",
    category: "Steel Planters",
    image: "/products/steel-cylinder-planter.jpg",
    imageAlt: "Cylindrical brushed steel floor planter",
    material: "Mild / Stainless Grade Steel",
    finish: "Raw Brushed Steel",
    dimensions: '12" Dia × 14" H (Set sizes available)',
    shapeUsage: "Cylindrical · Indoor lobby & office planters",
  },
  {
    id: "sp-02",
    title: "Tapered Architectural Steel Planter",
    category: "Steel Planters",
    image: "/products/steel-tapered-urn-planter.jpg",
    imageAlt: "Tapered minimal steel planter with folded rim",
    material: "Sheet Steel / GI Core",
    finish: "Unpainted Natural Steel",
    dimensions: '14" Top Dia × 9" Base × 16" H',
    shapeUsage: "Tapered Cone · Atrium, terrace & café decor",
  },
  {
    id: "sp-03",
    title: "Geometric Cube Steel Planter",
    category: "Steel Planters",
    image: "/products/steel-square-architectural-planter.jpg",
    imageAlt: "Square minimalist steel planter box",
    material: "Heavy-Gauge Steel",
    finish: "Raw Satin Steel",
    dimensions: '15" × 15" × 15" (Custom heights)',
    shapeUsage: "Square Cube · Commercial & courtyard planting",
  },
  {
    id: "sp-04",
    title: "Half-Round Wall-Mount Steel Planter",
    category: "Steel Planters",
    image: "/products/steel-wall-mounted-planter.jpg",
    imageAlt: "Half-round steel wall mounted pocket planter",
    material: "Galvanized Steel Sheet",
    finish: "Raw Galvanized / Brushed Steel",
    dimensions: '12" W × 5.5" D × 10" H',
    shapeUsage: "Wall Pocket · Balcony, wall & vertical gardens",
  },
  {
    id: "sp-05",
    title: "Heavy-Duty Stainless Steel Round Drum Planter",
    category: "Steel Planters",
    image: "/products/ss-round-drum-planter.svg",
    imageAlt: "Heavy-duty satin brushed stainless steel round drum planter",
    material: "Stainless Steel",
    finish: "Unpainted Satin Brushed",
    dimensions: '16" Dia × 16" H',
    shapeUsage: "Round Drum · Indoor/outdoor architectural decor",
  },
  {
    id: "sp-06",
    title: "Wall-Mounted Half-Round Metal Planter",
    category: "Steel Planters",
    image: "/products/gi-vintage-wall-half-round.svg",
    imageAlt: "Vintage raw steel wall-mounted half-round metal planter",
    material: "Galvanized Iron (GI)",
    finish: "Vintage Raw Steel",
    dimensions: '10" W × 5" D × 8" H',
    shapeUsage: "Wall Pocket · Vertical gardens & feature walls",
  },

  // --- Doorstep Planters ---
  {
    id: "dp-01",
    title: "Long Rectangular Doorstep Trough",
    category: "Doorstep Planters",
    image: "/products/doorstep-rectangular-trough.jpg",
    imageAlt: "Long rectangular galvanized steel doorstep trough planter",
    material: "Galvanized Iron / Steel",
    finish: "Unpainted Raw Galvanized",
    dimensions: '30" L × 10" W × 11" H',
    shapeUsage: "Rectangular · Entryway, sill & border trough",
  },
  {
    id: "dp-02",
    title: "Fluted Tall Doorstep Column Planter",
    category: "Doorstep Planters",
    image: "/products/doorstep-fluted-column-planter.jpg",
    imageAlt: "Tall fluted steel column doorstep planter",
    material: "Steel / GI Ribbed Sheet",
    finish: "Raw Brushed Metallic",
    dimensions: '12" Dia × 24" H',
    shapeUsage: "Tall Column · Porch entrance & foyer flanking",
  },
  {
    id: "dp-03",
    title: "Wide Low Doorstep Bowl Planter",
    category: "Doorstep Planters",
    image: "/products/doorstep-low-wide-bowl-planter.jpg",
    imageAlt: "Wide shallow round steel bowl planter for doorstep display",
    material: "Galvanized Iron / Steel",
    finish: "Unpainted Natural Metal",
    dimensions: '20" Dia × 8" H',
    shapeUsage: "Wide Bowl · Succulent arrangements & steps",
  },
  {
    id: "dp-04",
    title: "Courtyard Wall & Ledge Planter Set",
    category: "Doorstep Planters",
    image: "/products/doorstep-courtyard-wall-set.jpg",
    imageAlt: "Galvanized wall-mounted planters with wide steel bowl on courtyard ledge",
    material: "Galvanized Iron & Steel",
    finish: "Raw Galvanized Satin",
    dimensions: '11" Wall Pockets & 18" Bowl (Custom sets)',
    shapeUsage: "Entry Set · Courtyard, porch & wall display",
  },
  {
    id: "dp-05",
    title: "Tall Tapered Galvanized Planter",
    category: "Doorstep Planters",
    image: "/products/gi-tall-tapered-planter.svg",
    imageAlt: "Tall tapered raw matte zinc galvanized iron entrance planter",
    material: "Galvanized Iron (GI)",
    finish: "Raw Matte Zinc",
    dimensions: '12" Dia × 24" H',
    shapeUsage: "Tall Tapered · Entrance & commercial lobby",
  },
  {
    id: "dp-06",
    title: "Hanging Balcony Railing Planter (Dual Hook)",
    category: "Doorstep Planters",
    image: "/products/gi-balcony-railing-planter.svg",
    imageAlt: "Brushed zinc galvanized iron hanging balcony railing planter with dual hooks",
    material: "Galvanized Iron (GI)",
    finish: "Brushed Zinc",
    dimensions: '11" L × 5.5" W × 5" H',
    shapeUsage: "Railing Box · Balcony railings & urban homes",
  },

  // --- Color / Powder-Coated Planters ---
  {
    id: "cp-01",
    title: "Matte Olive Green Cylindrical Floor Planter",
    category: "Color Planters",
    image: "/products/color-olive-cylinder-planter.svg",
    imageAlt: "Matte olive green powder-coated cylindrical galvanized iron floor planter",
    material: "Galvanized Iron (GI)",
    finish: "Matte Powder-Coated (Olive Green)",
    dimensions: '12" Dia × 18" H',
    shapeUsage: "Cylindrical · Living room, cafés & offices",
  },
  {
    id: "cp-02",
    title: "Terracotta Rust Tapered Doorstep Planter",
    category: "Color Planters",
    image: "/products/color-terracotta-tapered-planter.svg",
    imageAlt: "Terracotta rust textured powder-coated tapered doorstep planter",
    material: "Galvanized Iron (GI)",
    finish: "Textured Powder-Coated (Terracotta)",
    dimensions: '14" Dia × 20" H',
    shapeUsage: "Tapered · Doorstep, porch & villa entrances",
  },
  {
    id: "cp-03",
    title: "Matte Charcoal Black Metal Planter with Stand",
    category: "Color Planters",
    image: "/products/color-charcoal-stand-planter.svg",
    imageAlt: "Matte charcoal black powder-coated metal planter elevated on a slender stand",
    material: "Galvanized Iron (GI)",
    finish: "Powder-Coated (Matte Black)",
    dimensions: '10" Dia × 22" H (with stand)',
    shapeUsage: "With Stand · Modern interiors & corner decor",
  },
  {
    id: "cp-04",
    title: "Cream Ivory Oval Table & Window Planter",
    category: "Color Planters",
    image: "/products/color-cream-ivory-oval-planter.svg",
    imageAlt: "Satin cream ivory powder-coated oval table and window planter",
    material: "Galvanized Iron (GI)",
    finish: "Satin Powder-Coated (Cream Ivory)",
    dimensions: '15" L × 6" W × 5.5" H',
    shapeUsage: "Oval Low · Windowsills, dining & reception",
  },
  {
    id: "cp-05",
    title: "Pastel Sage & Gold-Rim Ribbed Metal Pot",
    category: "Color Planters",
    image: "/products/color-sage-gold-ribbed-pot.svg",
    imageAlt: "Pastel sage green ribbed metal pot with brushed brass gold rim",
    material: "Galvanized Iron (GI)",
    finish: "Powder-Coated (Sage Green with Brass/Gold Rim)",
    dimensions: '8" Dia × 8" H',
    shapeUsage: "Ribbed Pot · Gifting, desks & boutique decor",
  },
];
