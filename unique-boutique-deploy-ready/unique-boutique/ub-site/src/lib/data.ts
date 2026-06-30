import { promises as fs } from "fs";
import path from "path";
import type { Product, Enquiry } from "@/types/product";

const PRODUCTS_PATH = path.join(process.cwd(), "data", "products.json");
const ENQUIRIES_PATH = path.join(process.cwd(), "data", "enquiries.json");

async function readJson<T>(filePath: string): Promise<T> {
  const raw = await fs.readFile(filePath, "utf-8");
  return JSON.parse(raw) as T;
}

async function writeJson<T>(filePath: string, data: T): Promise<void> {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export async function getAllProducts(): Promise<Product[]> {
  return readJson<Product[]>(PRODUCTS_PATH);
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await getAllProducts();
  return products.find((p) => p.slug === slug);
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const products = await getAllProducts();
  return products.find((p) => p.id === id);
}

export async function createProduct(product: Product): Promise<Product> {
  const products = await getAllProducts();
  products.unshift(product);
  await writeJson(PRODUCTS_PATH, products);
  return product;
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<Product | undefined> {
  const products = await getAllProducts();
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return undefined;
  products[idx] = { ...products[idx], ...updates, updatedAt: new Date().toISOString() };
  await writeJson(PRODUCTS_PATH, products);
  return products[idx];
}

export async function deleteProduct(id: string): Promise<boolean> {
  const products = await getAllProducts();
  const next = products.filter((p) => p.id !== id);
  if (next.length === products.length) return false;
  await writeJson(PRODUCTS_PATH, next);
  return true;
}

export async function getAllEnquiries(): Promise<Enquiry[]> {
  return readJson<Enquiry[]>(ENQUIRIES_PATH);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
