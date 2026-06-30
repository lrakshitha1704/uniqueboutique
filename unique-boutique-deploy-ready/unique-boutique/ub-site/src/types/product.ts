export type FabricType =
  | "Georgette"
  | "Silk"
  | "Organza"
  | "Sequence Net"
  | "Cotton"
  | "Banarasi Silk"
  | "Chiffon"
  | "Linen"
  | "Crepe";

export type ListingStatus = "Available" | "Pre-order" | "Out of Stock";
export type BlousePiece = "Unstitched" | "Pre-stitched" | "No";
export type PriceMode = "Fixed Price" | "Custom Tailoring Charges Apply";
export type ImageType = "Studio Shoot" | "Client Diary" | "Fabric Closeup";

export interface ProductAttributes {
  lightweight: boolean;
  heavyBorder: boolean;
  readyToWear: boolean;
  sheerFabric: boolean;
  includesPetticoat: boolean;
}

export interface Product {
  id: string;
  slug: string;

  // 1. Basic Information
  name: string;
  collection: string;
  fabric: FabricType;
  designer: string;

  // 2. Pricing & Inventory
  retailPrice: number;
  discountedPrice?: number;
  priceMode: PriceMode;
  stockCount: number;
  sku: string;

  // 3. Product Details
  length: string;
  blousePiece: BlousePiece;
  workType: string;
  careInstructions: string;

  // 4. Status & Listing
  status: ListingStatus;
  featuredOnHomepage: boolean;
  trending: boolean;
  imageType: ImageType;

  // 5. Description
  description: string;

  // 6. Ideal Occasions
  occasions: string[];

  // 7. Attributes
  attributes: ProductAttributes;

  // 8. Media
  videoUrl?: string;
  images: string[];

  // 9. SEO
  seoTitle: string;
  metaDescription: string;
  urlSlug: string;
  focusKeywords: string;

  createdAt: string;
  updatedAt: string;
}

export interface Enquiry {
  id: string;
  productId?: string;
  productName?: string;
  customerName: string;
  email: string;
  phone: string;
  message: string;
  status: "New" | "Responded" | "Closed";
  createdAt: string;
}
