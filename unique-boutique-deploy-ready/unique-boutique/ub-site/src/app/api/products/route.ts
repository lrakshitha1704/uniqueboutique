import { NextRequest, NextResponse } from "next/server";
import { getAllProducts, createProduct, slugify } from "@/lib/data";
import type { Product } from "@/types/product";

export async function GET() {
  const products = await getAllProducts();
  return NextResponse.json(products);
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (!body.name || typeof body.name !== "string") {
    return NextResponse.json({ error: "Product name is required" }, { status: 400 });
  }

  const id = `p${Date.now()}`;
  const now = new Date().toISOString();
  const slug = body.urlSlug ? slugify(body.urlSlug) : slugify(body.name);

  const product: Product = {
    id,
    slug,
    name: body.name,
    collection: body.collection ?? "",
    fabric: body.fabric ?? "Cotton",
    designer: body.designer ?? "",
    retailPrice: Number(body.retailPrice) || 0,
    discountedPrice: body.discountedPrice ? Number(body.discountedPrice) : undefined,
    priceMode: body.priceMode ?? "Fixed Price",
    stockCount: Number(body.stockCount) || 0,
    sku: body.sku ?? `UB-${id.toUpperCase()}`,
    length: body.length ?? "",
    blousePiece: body.blousePiece ?? "No",
    workType: body.workType ?? "",
    careInstructions: body.careInstructions ?? "",
    status: body.status ?? "Available",
    featuredOnHomepage: !!body.featuredOnHomepage,
    trending: !!body.trending,
    imageType: body.imageType ?? "Studio Shoot",
    description: body.description ?? "",
    occasions: Array.isArray(body.occasions) ? body.occasions : [],
    attributes: {
      lightweight: !!body.attributes?.lightweight,
      heavyBorder: !!body.attributes?.heavyBorder,
      readyToWear: !!body.attributes?.readyToWear,
      sheerFabric: !!body.attributes?.sheerFabric,
      includesPetticoat: !!body.attributes?.includesPetticoat,
    },
    videoUrl: body.videoUrl ?? "",
    images: Array.isArray(body.images) ? body.images : [],
    seoTitle: body.seoTitle ?? body.name,
    metaDescription: body.metaDescription ?? "",
    urlSlug: slug,
    focusKeywords: body.focusKeywords ?? "",
    createdAt: now,
    updatedAt: now,
  };

  const created = await createProduct(product);
  return NextResponse.json(created, { status: 201 });
}
