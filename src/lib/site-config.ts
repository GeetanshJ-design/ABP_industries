import { CompanySettings, CurrencyCode, Product, ProductCategory } from "./types";

/**
 * Editable AP Plastic Industries configuration.
 * Replace placeholder values below (or via environment variables / Admin Dashboard)
 * with verified company details before production launch.
 */
export const DEFAULT_COMPANY_SETTINGS: CompanySettings = {
  brandName: "AP Plastic Industries",
  legalName: "AP Plastic Industries",
  tagline: "Precision Silicone & Rubber Branding Components for Footwear",
  country: "India",
  businessEmail:
    process.env.NEXT_PUBLIC_COMPANY_EMAIL || "[EDITABLE: export@your-domain.com]",
  whatsappNumber:
    process.env.NEXT_PUBLIC_COMPANY_WHATSAPP || "+91 98915 56668",
  phoneNumber:
    process.env.NEXT_PUBLIC_COMPANY_PHONE || "+91 98915 56668, +91 98737 38525",
  address: "[EDITABLE: Street Address, Industrial Area, City, State, PIN Code, India]",
  googleMapsUrl: "[EDITABLE: Google Maps Embed / Location URL]",
  workingHours: "[EDITABLE: Monday – Saturday, Business Hours IST]",
  exportMarkets: [
    "Vietnam",
    "Bangladesh",
    "Indonesia",
    "UAE",
    "Saudi Arabia",
    "Turkey",
    "Italy",
    "Other International Markets",
  ],
  updatedAt: new Date(0).toISOString(),
};

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "silicone-shoe-logos",
    name: "Silicone Shoe Logos",
    shortName: "Silicone Logos",
    description:
      "Flexible, sharp-edged silicone branding logos developed for uppers, side panels, and tongues across casual and athletic footwear.",
    image: "/images/silicone-shoe-logo.jpg",
  },
  {
    slug: "rubber-shoe-stickers",
    name: "Rubber Shoe Stickers",
    shortName: "Rubber Stickers",
    description:
      "Durable moulded rubber stickers with textured surfaces and customizable backing options for footwear manufacturing lines.",
    image: "/images/rubber-shoe-sticker.jpg",
  },
  {
    slug: "3d-silicone-labels",
    name: "3D Silicone Labels",
    shortName: "3D Silicone Labels",
    description:
      "Multi-layered raised silicone labels engineered with clean bevel edges, crisp micro-details, and high tactile definition.",
    image: "/images/silicone-shoe-logo.jpg",
  },
  {
    slug: "custom-footwear-branding-logos",
    name: "Custom Footwear Branding Logos",
    shortName: "Custom Branding",
    description:
      "Bespoke logos manufactured from buyer artwork and CAD specifications in matched colors, shapes, and surface finishes.",
    image: "/images/hero-footwear.jpg",
  },
  {
    slug: "sandal-branding-stickers",
    name: "Sandal Branding Stickers",
    shortName: "Sandal Stickers",
    description:
      "Contoured silicone and rubber branding badges tailored for sandal straps, vamps, and outer trim panels.",
    image: "/images/sandal-slipper-logos.jpg",
  },
  {
    slug: "slipper-rubber-logos",
    name: "Slipper Rubber Logos",
    shortName: "Slipper Logos",
    description:
      "Flexible rubber logos designed to pair cleanly with EVA, PU, and rubber slipper straps and footbeds.",
    image: "/images/sandal-slipper-logos.jpg",
  },
  {
    slug: "sports-footwear-logos",
    name: "Sports Footwear Logos",
    shortName: "Sports Logos",
    description:
      "Lightweight, high-definition silicone and rubber emblems suited for performance runners, trainers, and court shoes.",
    image: "/images/hero-footwear.jpg",
  },
  {
    slug: "customized-moulded-labels",
    name: "Customized Moulded Labels",
    shortName: "Moulded Labels",
    description:
      "Project-specific moulded labels combining multi-color layers, varied textures, and custom mould geometries for bulk orders.",
    image: "/images/manufacturing-mould.jpg",
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod-01",
    slug: "precision-3d-silicone-shoe-logo",
    name: "Precision 3D Silicone Shoe Logo",
    category: "silicone-shoe-logos",
    shortDescription:
      "Raised silicone branding patch with sharp edge definition for shoe uppers, heel counters, and side panels.",
    fullDescription:
      "Manufactured to buyer specifications using custom-developed moulds, this silicone logo series delivers crisp multi-level relief and flexible bonding behavior suitable for modern footwear production.",
    material: "Industrial-grade Silicone Compound",
    finishOptions: ["Matte", "Semi-Gloss", "Dual Matte/Gloss", "Micro-Textured"],
    customizationOptions: [
      "Custom shape & thickness",
      "Multi-color matching",
      "3D layered relief",
      "Backing option tailored to substrate",
    ],
    typicalApplications: ["Sneakers", "Casual shoes", "Private-label uppers"],
    imageUrl: "/images/silicone-shoe-logo.jpg",
    gallery: ["/images/silicone-shoe-logo.jpg", "/images/hero-footwear.jpg"],
    moqNote: "[EDITABLE: Insert MOQ per design/color]",
    dimensionsNote: "Custom dimensions to drawing",
    featured: true,
    sortOrder: 1,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "prod-02",
    slug: "flexible-embossed-rubber-shoe-sticker",
    name: "Flexible Embossed Rubber Shoe Sticker",
    category: "rubber-shoe-stickers",
    shortDescription:
      "Textured rubber branding sticker engineered for high flexibility across curved shoe uppers and heel tabs.",
    fullDescription:
      "Built for clean application during footwear assembly, AP Plastic Industries rubber shoe stickers combine raised lettering and surface knurling options with reliable flexibility across mesh, synthetic leather, and knit panels.",
    material: "Moulded Rubber / Custom Elastomer Blend",
    finishOptions: ["Knurled Matte", "Satin", "Glossy Accent"],
    customizationOptions: [
      "Custom dimensions & profile",
      "Raised or recessed branding",
      "Multi-tone colourways",
      "Stitch-channel or adhesive-ready base",
    ],
    typicalApplications: ["Heel tabs", "Tongue patches", "Side panel trims"],
    imageUrl: "/images/rubber-shoe-sticker.jpg",
    gallery: ["/images/rubber-shoe-sticker.jpg", "/images/manufacturing-mould.jpg"],
    moqNote: "[EDITABLE: Insert MOQ per design/color]",
    dimensionsNote: "Custom dimensions to drawing",
    featured: true,
    sortOrder: 2,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "prod-03",
    slug: "multi-layer-3d-silicone-label",
    name: "Multi-Layer 3D Silicone Label",
    category: "3d-silicone-labels",
    shortDescription:
      "High-definition dimensional silicone label featuring crisp stacked layers and controlled edge bevels.",
    fullDescription:
      "Designed for brands seeking refined architectural depth on footwear uppers and accessories. Supports complex geometric marks, contrasting matte/gloss finishes, and custom thickness profiles.",
    material: "High-Definition Silicone",
    finishOptions: ["Soft Matte", "Bevelled Edge", "Tactile Micro-Grain"],
    customizationOptions: [
      "2D / 3D stacked layering",
      "Pantone-referenced colour matching",
      "Custom bevel angles",
      "Custom artwork tooling",
    ],
    typicalApplications: ["Athletic uppers", "Lifestyle footwear", "Tongue branding"],
    imageUrl: "/images/silicone-shoe-logo.jpg",
    gallery: ["/images/silicone-shoe-logo.jpg", "/images/rubber-shoe-sticker.jpg"],
    moqNote: "[EDITABLE: Insert MOQ per design/color]",
    dimensionsNote: "Custom dimensions to drawing",
    featured: true,
    sortOrder: 3,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "prod-04",
    slug: "custom-footwear-branding-logo-patch",
    name: "Custom Footwear Branding Logo Patch",
    category: "custom-footwear-branding-logos",
    shortDescription:
      "Bespoke silicone or rubber logo patches engineered directly from your vector artwork and sample spec.",
    fullDescription:
      "Developed collaboratively from concept drawing to mould creation and pre-production sample approval. Suitable for OEM footwear factories and private-label collections needing consistent repeat orders.",
    material: "Silicone or Rubber (Application-Specific)",
    finishOptions: ["Matte", "Satin", "Brushed Texture", "Custom Emboss"],
    customizationOptions: [
      "Full OEM/private-label tooling",
      "Custom silhouette cutting",
      "Multi-colour infill",
      "Tailored hardness & flexibility",
    ],
    typicalApplications: ["Private-label footwear", "Export collections", "Custom capsules"],
    imageUrl: "/images/hero-footwear.jpg",
    gallery: ["/images/hero-footwear.jpg", "/images/manufacturing-mould.jpg"],
    moqNote: "[EDITABLE: Insert MOQ per design/color]",
    dimensionsNote: "Custom dimensions to drawing",
    featured: true,
    sortOrder: 4,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "prod-05",
    slug: "sandal-strap-branding-sticker",
    name: "Sandal Strap Branding Sticker",
    category: "sandal-branding-stickers",
    shortDescription:
      "Low-profile contoured silicone and rubber stickers built specifically for sandal straps and trims.",
    fullDescription:
      "Engineered to flex comfortably along narrow sandal straps without edge lifting. Available in clean matte tones or contrasting raised lettering matched to your seasonal palette.",
    material: "Flexible Silicone / Rubber",
    finishOptions: ["Matte", "Fine Pebble", "Dual-Finish"],
    customizationOptions: [
      "Curved or narrow strap geometries",
      "Custom colour palettes",
      "Debossed or embossed lettering",
      "Consistent repeat sizing",
    ],
    typicalApplications: ["Strappy sandals", "Outdoor sandals", "Casual flats"],
    imageUrl: "/images/sandal-slipper-logos.jpg",
    gallery: ["/images/sandal-slipper-logos.jpg", "/images/rubber-shoe-sticker.jpg"],
    moqNote: "[EDITABLE: Insert MOQ per design/color]",
    dimensionsNote: "Custom dimensions to drawing",
    featured: false,
    sortOrder: 5,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "prod-06",
    slug: "slipper-rubber-strap-logo",
    name: "Slipper Rubber Strap Logo",
    category: "slipper-rubber-logos",
    shortDescription:
      "Durable rubber branding badges sized for EVA, PU, and rubber slipper uppers and wide slide straps.",
    fullDescription:
      "Provides bold, legible brand identification across high-volume slide and slipper lines with clean surface definition and customizable colour blocking.",
    material: "Moulded Rubber",
    finishOptions: ["Matte", "Ribbed Texture", "High-Contrast Two-Tone"],
    customizationOptions: [
      "Wide slide or flip-flop strap sizing",
      "Multi-colour moulding",
      "Custom thickness options",
      "Bulk carton packaging",
    ],
    typicalApplications: ["Pool slides", "Casual slippers", "Home footwear"],
    imageUrl: "/images/sandal-slipper-logos.jpg",
    gallery: ["/images/sandal-slipper-logos.jpg", "/images/silicone-shoe-logo.jpg"],
    moqNote: "[EDITABLE: Insert MOQ per design/color]",
    dimensionsNote: "Custom dimensions to drawing",
    featured: false,
    sortOrder: 6,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "prod-07",
    slug: "sports-footwear-silicone-emblem",
    name: "Sports Footwear Silicone Emblem",
    category: "sports-footwear-logos",
    shortDescription:
      "Lightweight precision silicone emblems designed for running shoes, trainers, and performance footwear.",
    fullDescription:
      "Balanced for clean contour integration over engineered mesh and synthetic overlays. Manufactured with fine edge control and crisp multi-colour separation.",
    material: "Lightweight Silicone Compound",
    finishOptions: ["Ultra-Matte", "Technical Grain", "Satin Highlight"],
    customizationOptions: [
      "Lightweight thin-profile moulding",
      "Multi-colour sport accents",
      "Dynamic tapered edges",
      "Custom artwork reproduction",
    ],
    typicalApplications: ["Running shoes", "Training shoes", "Athleisure sneakers"],
    imageUrl: "/images/hero-footwear.jpg",
    gallery: ["/images/hero-footwear.jpg", "/images/silicone-shoe-logo.jpg"],
    moqNote: "[EDITABLE: Insert MOQ per design/color]",
    dimensionsNote: "Custom dimensions to drawing",
    featured: false,
    sortOrder: 7,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "prod-08",
    slug: "customized-moulded-branding-label",
    name: "Customized Moulded Branding Label",
    category: "customized-moulded-labels",
    shortDescription:
      "Tool-built moulded labels supporting bespoke silhouettes, textures, and complex multi-color layouts.",
    fullDescription:
      "Engineered from custom CNC mould cavities to match exact customer design briefs. Supports sampling iterations prior to approving bulk manufacturing.",
    material: "Silicone / Rubber (Custom Specification)",
    finishOptions: ["Matte", "Gloss", "Micro-Patterned", "Multi-Layer"],
    customizationOptions: [
      "Dedicated mould development",
      "Custom shapes & cutouts",
      "Multi-texture combinations",
      "Pre-production sample approval",
    ],
    typicalApplications: ["Specialty footwear", "Safety & work boots", "Export OEM orders"],
    imageUrl: "/images/manufacturing-mould.jpg",
    gallery: ["/images/manufacturing-mould.jpg", "/images/rubber-shoe-sticker.jpg"],
    moqNote: "[EDITABLE: Insert MOQ per design/color]",
    dimensionsNote: "Custom dimensions to drawing",
    featured: false,
    sortOrder: 8,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
];

export const INDUSTRIES_SERVED = [
  {
    title: "Shoe Manufacturers",
    description: "Consistent silicone and rubber branding components supplied for structured footwear assembly lines.",
  },
  {
    title: "Sandal Manufacturers",
    description: "Flexible strap and vamp stickers designed to follow contoured sandal profiles cleanly.",
  },
  {
    title: "Slipper Manufacturers",
    description: "Bulk rubber logos engineered for EVA, PU, and rubber slipper and slide collections.",
  },
  {
    title: "Sports Footwear Brands",
    description: "Sharp, lightweight 3D emblems crafted for athletic uppers, tongues, and heel panels.",
  },
  {
    title: "Footwear Exporters",
    description: "Export-oriented component development and packaging tailored for repeat bulk shipments.",
  },
  {
    title: "International Wholesalers",
    description: "Multi-category component sourcing with structured quotation workflows for regional buyers.",
  },
  {
    title: "Private-Label Companies",
    description: "Custom mould creation and confidential sampling to support proprietary brand identities.",
  },
];

export const CUSTOMIZATION_CAPABILITIES = [
  {
    title: "Custom Shapes",
    description: "Precision silhouettes contoured to match exact brand icons, heel curves, and strap profiles.",
  },
  {
    title: "Custom Sizes",
    description: "Scaled dimensions from micro tongue tags to bold statement emblems and wide slide patches.",
  },
  {
    title: "Multiple Colours",
    description: "Single-tone minimalist marks through multi-colour layered designs matched to reference swatches.",
  },
  {
    title: "3D Designs",
    description: "Stepped heights, bevelled contours, and recessed detailing for strong tactile definition.",
  },
  {
    title: "Different Textures",
    description: "Matte, satin, gloss accents, knurled micro-grain, and dual-finish surface combinations.",
  },
  {
    title: "Custom Logos",
    description: "Faithful reproduction of buyer-supplied vector artwork, typography, and monogram badges.",
  },
  {
    title: "Custom Mould Development",
    description: "Project-specific mould tooling developed prior to sampling and approved before bulk production.",
  },
];

export const CUSTOMIZATION_STEPS = [
  {
    step: "01",
    title: "Customer Shares the Design",
    description: "Submit vector artwork, sketch, or reference photo along with approximate size and target footwear type.",
  },
  {
    step: "02",
    title: "Material & Specifications Discussion",
    description: "Review silicone or rubber compound options, colour palette, thickness, texture, and estimated order quantity.",
  },
  {
    step: "03",
    title: "Sample Development",
    description: "Develop tooling and produce physical pre-production samples matching the agreed specification.",
  },
  {
    step: "04",
    title: "Customer Approval",
    description: "Buyer inspects sample clarity, colour, flexibility, and fit before authorizing full production.",
  },
  {
    step: "05",
    title: "Bulk Manufacturing",
    description: "Produce the approved order quantity under controlled, repeatable batch parameters.",
  },
  {
    step: "06",
    title: "Quality Inspection & Dispatch",
    description: "Inspect finished components, pack securely for transit, and coordinate international dispatch.",
  },
];

export const MANUFACTURING_STAGES = [
  {
    id: "raw-materials",
    number: "01",
    title: "Raw Materials",
    description:
      "Selection of silicone and rubber compounds alongside pigment preparation according to approved colour and flexibility requirements.",
    placeholderNote: "[EDITABLE: Add verified material grade specifications if applicable]",
    image: "/images/rubber-shoe-sticker.jpg",
  },
  {
    id: "design-mould",
    number: "02",
    title: "Design & Mould Development",
    description:
      "Artwork translation into CAD cavity layouts and precision mould tooling tailored to each buyer's logo dimensions and relief profile.",
    placeholderNote: "[EDITABLE: Add in-house tooling details or CAD workflow notes]",
    image: "/images/manufacturing-mould.jpg",
  },
  {
    id: "production",
    number: "03",
    title: "Production",
    description:
      "Controlled dispensing, moulding, and curing cycles designed to maintain uniform thickness, clean edges, and colour separation across bulk runs.",
    placeholderNote: "[EDITABLE: Add verified production capabilities or machinery details]",
    image: "/images/silicone-shoe-logo.jpg",
  },
  {
    id: "quality-inspection",
    number: "04",
    title: "Quality Inspection",
    description:
      "Visual and dimensional checks reviewing edge sharpness, colour consistency, surface finish, and defect screening prior to packing.",
    placeholderNote: "[EDITABLE: Add verified inspection procedures or testing standards]",
    image: "/images/hero-footwear.jpg",
  },
  {
    id: "packaging",
    number: "05",
    title: "Packaging",
    description:
      "Organized sorting, protective inner packing, and export-ready outer cartons labelled clearly by SKU, colourway, and batch reference.",
    placeholderNote: "[EDITABLE: Add standard carton dimensions or custom labelling options]",
    image: "/images/sandal-slipper-logos.jpg",
  },
  {
    id: "dispatch",
    number: "06",
    title: "Dispatch",
    description:
      "Coordinated handover with freight forwarders and courier partners to support timely domestic and international B2B deliveries.",
    placeholderNote: "[EDITABLE: Add preferred shipping terms such as EXW/FOB/CIF and ports]",
    image: "/images/manufacturing-mould.jpg",
  },
];

export const TARGET_COUNTRIES = [
  "Vietnam",
  "Bangladesh",
  "Indonesia",
  "United Arab Emirates",
  "Saudi Arabia",
  "Turkey",
  "Italy",
  "India",
  "China",
  "Thailand",
  "Cambodia",
  "Malaysia",
  "Egypt",
  "Morocco",
  "Spain",
  "Portugal",
  "Germany",
  "United Kingdom",
  "United States",
  "Brazil",
  "Mexico",
  "Other",
];

export const CURRENCY_OPTIONS: { code: CurrencyCode; label: string; symbol: string }[] = [
  { code: "USD", label: "USD ($)", symbol: "$" },
  { code: "EUR", label: "EUR (€)", symbol: "€" },
  { code: "INR", label: "INR (₹)", symbol: "₹" },
];

export const MATERIAL_OPTIONS = [
  "Silicone (Standard / Flexible)",
  "High-Definition 3D Silicone",
  "Moulded Rubber",
  "Dual Silicone & Rubber Blend",
  "Not Sure — Need Recommendation",
];

export const STICKER_SHOWCASE_ITEMS = [
  {
    id: "stk-00",
    title: "3D Floating Multi-Layer Emblems",
    category: "Signature Collection",
    description:
      "Raised obsidian, metallic gold, white, and steel-blue 3D silicone emblems engineered for flagship sports & lifestyle shoes.",
    finish: "Gold / 3D Bevel",
    image: "/images/stickers/stickers-3d-floating-hero.jpg",
  },
  {
    id: "stk-01",
    title: "Athletic Heel & Side-Panel Stickers",
    category: "Sports & Running Footwear",
    description:
      "Raised 3D silicone emblems engineered for curved heel counters and dynamic athletic upper panels.",
    finish: "Matte / Dual-Bevel",
    image: "/images/stickers/athletic-heel-stickers.jpg",
  },
  {
    id: "stk-02",
    title: "Heavy-Duty Crest & Shield Badges",
    category: "Outdoor & Performance Shoes",
    description:
      "Multi-layer moulded rubber badges with sharp geometric ridges built for rugged footwear lines.",
    finish: "Dual Matte / Gloss",
    image: "/images/stickers/sports-shield-badges.jpg",
  },
  {
    id: "stk-03",
    title: "Striped & Grooved Strap Patches",
    category: "Slides, Sandals & Slippers",
    description:
      "Flexible ribbed rubber stickers with stitch-channel borders suited for EVA, PU, and rubber straps.",
    finish: "Embossed Matte",
    image: "/images/stickers/strap-striped-stickers.jpg",
  },
  {
    id: "stk-04",
    title: "Hexagonal 3D Silicone Logos",
    category: "Casual & Lifestyle Sneakers",
    description:
      "Crisp multi-colour raised silicone patches with fine micro-edge separation for private-label uppers.",
    finish: "High-Definition 3D",
    image: "/images/silicone-shoe-logo.jpg",
  },
  {
    id: "stk-05",
    title: "Flexible Knurled Rubber Stickers",
    category: "Tongue & Quarter Branding",
    description:
      "Contoured rubber patches designed to bend cleanly across mesh, knit, and synthetic leather uppers.",
    finish: "Knurled Texture",
    image: "/images/rubber-shoe-sticker.jpg",
  },
];

export const SEO_KEYWORDS = [
  "Silicone Shoe Logo Manufacturer",
  "Rubber Shoe Stickers Manufacturer",
  "Silicone Footwear Labels Supplier",
  "Custom Rubber Shoe Logos",
  "Silicone Sandal Stickers Manufacturer",
  "Footwear Branding Components Manufacturer India",
  "Custom Silicone Labels for Shoes",
  "Rubber Footwear Logo Supplier",
];
