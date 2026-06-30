"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud, Bold, Italic, List, Loader2 } from "lucide-react";
import { FormCard, FormField, inputClass, selectClass, textareaClass } from "./FormCard";

const FABRIC_OPTIONS = ["Georgette", "Silk", "Organza", "Sequence Net", "Cotton", "Banarasi Silk", "Chiffon", "Linen", "Crepe"];
const ATTRIBUTE_OPTIONS: { key: keyof FormState["attributes"]; label: string }[] = [
  { key: "lightweight", label: "Lightweight" },
  { key: "heavyBorder", label: "Heavy Border" },
  { key: "readyToWear", label: "Ready to Wear" },
  { key: "sheerFabric", label: "Sheer / Transparent Fabric" },
  { key: "includesPetticoat", label: "Includes Petticoat" },
];
const OCCASION_SUGGESTIONS = [
  "Wedding", "Reception", "Sangeet", "Cocktail Party", "Engagement",
  "Festive Pooja", "Family Function", "Office Wear", "Casual Outing", "Day Wedding Function",
];

interface FormState {
  name: string;
  collection: string;
  fabric: string;
  designer: string;
  retailPrice: string;
  discountedPrice: string;
  priceMode: string;
  stockCount: string;
  length: string;
  blousePiece: string;
  workType: string;
  careInstructions: string;
  status: string;
  featuredOnHomepage: string;
  trending: string;
  imageType: string;
  description: string;
  occasions: string[];
  attributes: {
    lightweight: boolean;
    heavyBorder: boolean;
    readyToWear: boolean;
    sheerFabric: boolean;
    includesPetticoat: boolean;
  };
  videoUrl: string;
  seoTitle: string;
  metaDescription: string;
  urlSlug: string;
  focusKeywords: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  collection: "",
  fabric: FABRIC_OPTIONS[0],
  designer: "",
  retailPrice: "",
  discountedPrice: "",
  priceMode: "Fixed Price",
  stockCount: "",
  length: "",
  blousePiece: "Unstitched",
  workType: "",
  careInstructions: "Dry Clean Only",
  status: "Available",
  featuredOnHomepage: "No",
  trending: "No",
  imageType: "Studio Shoot",
  description: "",
  occasions: [],
  attributes: {
    lightweight: false,
    heavyBorder: false,
    readyToWear: false,
    sheerFabric: false,
    includesPetticoat: false,
  },
  videoUrl: "",
  seoTitle: "",
  metaDescription: "",
  urlSlug: "",
  focusKeywords: "",
};

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function ProductForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [occasionInput, setOccasionInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function toggleAttribute(key: keyof FormState["attributes"]) {
    setForm((f) => ({
      ...f,
      attributes: { ...f.attributes, [key]: !f.attributes[key] },
    }));
  }

  function addOccasion(value: string) {
    const v = value.trim();
    if (!v || form.occasions.includes(v)) return;
    setForm((f) => ({ ...f, occasions: [...f.occasions, v] }));
    setOccasionInput("");
  }

  function removeOccasion(value: string) {
    setForm((f) => ({ ...f, occasions: f.occasions.filter((o) => o !== value) }));
  }

  function handleNameChange(value: string) {
    setForm((f) => ({
      ...f,
      name: value,
      urlSlug: f.urlSlug && f.urlSlug !== slugify(f.name) ? f.urlSlug : slugify(value),
      seoTitle: f.seoTitle && f.seoTitle !== `${f.name} | Unique Boutique` ? f.seoTitle : value ? `${value} | Unique Boutique` : "",
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!form.name.trim()) {
      setError("Product Name is required.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          retailPrice: Number(form.retailPrice) || 0,
          discountedPrice: form.discountedPrice ? Number(form.discountedPrice) : undefined,
          stockCount: Number(form.stockCount) || 0,
          featuredOnHomepage: form.featuredOnHomepage === "Yes",
          trending: form.trending === "Yes",
          images: [],
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Failed to create product");
      }
      router.push("/admin/products?created=1");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="pb-28">
      <div className="px-8 py-7 max-w-4xl mx-auto space-y-6">
        {error && (
          <div className="rounded-md border border-red-300 bg-red-50 text-red-700 text-sm px-4 py-3">
            {error}
          </div>
        )}

        {/* 1. Basic Information */}
        <FormCard number={1} title="Basic Information">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField label="Product Name" required className="sm:col-span-2">
              <input
                className={inputClass}
                placeholder="e.g. Kanjeevaram Emerald Zari Silk Saree"
                value={form.name}
                onChange={(e) => handleNameChange(e.target.value)}
              />
            </FormField>
            <FormField label="Collection / Theme Name">
              <input
                className={inputClass}
                placeholder="e.g. Vana Mahal"
                value={form.collection}
                onChange={(e) => set("collection", e.target.value)}
              />
            </FormField>
            <FormField label="Fabric / Material Type" required>
              <select
                className={selectClass}
                value={form.fabric}
                onChange={(e) => set("fabric", e.target.value)}
              >
                {FABRIC_OPTIONS.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </FormField>
            <FormField label="Designer / Vendor" className="sm:col-span-2">
              <input
                className={inputClass}
                placeholder="e.g. In-house Atelier, or vendor name"
                value={form.designer}
                onChange={(e) => set("designer", e.target.value)}
              />
            </FormField>
          </div>
        </FormCard>

        {/* 2. Pricing & Inventory */}
        <FormCard number={2} title="Pricing & Inventory">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField label="Retail Price (₹)" required>
              <input
                type="number"
                min="0"
                className={inputClass}
                placeholder="e.g. 28500"
                value={form.retailPrice}
                onChange={(e) => set("retailPrice", e.target.value)}
              />
            </FormField>
            <FormField label="Discounted Price (₹)" hint="Optional">
              <input
                type="number"
                min="0"
                className={inputClass}
                placeholder="e.g. 24900"
                value={form.discountedPrice}
                onChange={(e) => set("discountedPrice", e.target.value)}
              />
            </FormField>
            <FormField label="Price Negotiable / Customizable?">
              <select
                className={selectClass}
                value={form.priceMode}
                onChange={(e) => set("priceMode", e.target.value)}
              >
                <option>Fixed Price</option>
                <option>Custom Tailoring Charges Apply</option>
              </select>
            </FormField>
            <FormField label="Stock / SKU Count" required>
              <input
                type="number"
                min="0"
                className={inputClass}
                placeholder="e.g. 6"
                value={form.stockCount}
                onChange={(e) => set("stockCount", e.target.value)}
              />
            </FormField>
          </div>
        </FormCard>

        {/* 3. Product Details */}
        <FormCard number={3} title="Product Details">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField label="Saree / Dress Length">
              <input
                className={inputClass}
                placeholder="e.g. 5.5m with running blouse"
                value={form.length}
                onChange={(e) => set("length", e.target.value)}
              />
            </FormField>
            <FormField label="Blouse Piece Included?">
              <select
                className={selectClass}
                value={form.blousePiece}
                onChange={(e) => set("blousePiece", e.target.value)}
              >
                <option>Unstitched</option>
                <option>Pre-stitched</option>
                <option>No</option>
              </select>
            </FormField>
            <FormField label="Work / Embellishment Type" className="sm:col-span-2">
              <input
                className={inputClass}
                placeholder="e.g. Sequence Embroidery, Zari Border"
                value={form.workType}
                onChange={(e) => set("workType", e.target.value)}
              />
            </FormField>
            <FormField label="Care Instructions" className="sm:col-span-2">
              <input
                className={inputClass}
                placeholder="e.g. Dry Clean Only"
                value={form.careInstructions}
                onChange={(e) => set("careInstructions", e.target.value)}
              />
            </FormField>
          </div>
        </FormCard>

        {/* 4. Status & Listing */}
        <FormCard number={4} title="Status & Listing">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField label="Listing Status">
              <select
                className={selectClass}
                value={form.status}
                onChange={(e) => set("status", e.target.value)}
              >
                <option>Available</option>
                <option>Pre-order</option>
                <option>Out of Stock</option>
              </select>
            </FormField>
            <FormField label="Featured on Homepage">
              <select
                className={selectClass}
                value={form.featuredOnHomepage}
                onChange={(e) => set("featuredOnHomepage", e.target.value)}
              >
                <option>No</option>
                <option>Yes</option>
              </select>
            </FormField>
            <FormField label="Trending Badge">
              <select
                className={selectClass}
                value={form.trending}
                onChange={(e) => set("trending", e.target.value)}
              >
                <option>No</option>
                <option>Yes</option>
              </select>
            </FormField>
            <FormField label="Image Type">
              <select
                className={selectClass}
                value={form.imageType}
                onChange={(e) => set("imageType", e.target.value)}
              >
                <option>Studio Shoot</option>
                <option>Client Diary</option>
                <option>Fabric Closeup</option>
              </select>
            </FormField>
          </div>
        </FormCard>

        {/* 5. Description */}
        <FormCard number={5} title="Description" subtitle="A creative description of the outfit — fabric, feel, craft story.">
          <div className="border border-charcoal/15 rounded-md overflow-hidden">
            <div className="flex items-center gap-1 px-3 py-2 border-b border-charcoal/10 bg-ivory-dim/50">
              <button type="button" className="p-1.5 rounded hover:bg-charcoal/10 text-charcoal/60"><Bold size={14} /></button>
              <button type="button" className="p-1.5 rounded hover:bg-charcoal/10 text-charcoal/60"><Italic size={14} /></button>
              <button type="button" className="p-1.5 rounded hover:bg-charcoal/10 text-charcoal/60"><List size={14} /></button>
            </div>
            <textarea
              rows={5}
              className="w-full px-3.5 py-3 text-sm focus:outline-none resize-none"
              placeholder="Describe the saree — fabric feel, weave story, why it's special..."
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
            />
          </div>
        </FormCard>

        {/* 6. Ideal Occasions */}
        <FormCard number={6} title="Ideal Occasions" subtitle="Add specific use cases for this piece.">
          <div className="flex flex-wrap gap-2 mb-3">
            {form.occasions.map((occ) => (
              <span
                key={occ}
                className="inline-flex items-center gap-1.5 bg-forest/10 text-forest text-xs px-3 py-1.5 rounded-full"
              >
                {occ}
                <button type="button" onClick={() => removeOccasion(occ)} className="hover:text-red-600">×</button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              className={inputClass}
              placeholder="Type an occasion and press Enter (e.g. Sangeet)"
              value={occasionInput}
              onChange={(e) => setOccasionInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addOccasion(occasionInput);
                }
              }}
            />
            <button
              type="button"
              onClick={() => addOccasion(occasionInput)}
              className="px-4 py-2.5 text-sm border border-charcoal/15 rounded-md hover:bg-charcoal/5 shrink-0"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {OCCASION_SUGGESTIONS.filter((o) => !form.occasions.includes(o)).map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => addOccasion(o)}
                className="text-xs text-charcoal/50 border border-dashed border-charcoal/20 rounded-full px-3 py-1 hover:border-forest hover:text-forest transition-colors"
              >
                + {o}
              </button>
            ))}
          </div>
        </FormCard>

        {/* 7. Product Attributes */}
        <FormCard number={7} title="Product Attributes / Features">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {ATTRIBUTE_OPTIONS.map(({ key, label }) => (
              <label
                key={key}
                className="flex items-center gap-2.5 border border-charcoal/12 rounded-md px-3.5 py-3 cursor-pointer hover:border-forest/40 transition-colors"
              >
                <input
                  type="checkbox"
                  checked={form.attributes[key]}
                  onChange={() => toggleAttribute(key)}
                  className="accent-forest w-4 h-4"
                />
                <span className="text-sm text-charcoal/75">{label}</span>
              </label>
            ))}
          </div>
        </FormCard>

        {/* 8. Media */}
        <FormCard number={8} title="Media">
          <div className="space-y-5">
            <FormField label="Video Tour URL" hint="YouTube or Instagram Reel link of the garment / fabric movement walkthrough.">
              <input
                className={inputClass}
                placeholder="e.g. https://www.instagram.com/reel/..."
                value={form.videoUrl}
                onChange={(e) => set("videoUrl", e.target.value)}
              />
            </FormField>

            <div>
              <label className="text-[11px] tracking-wide uppercase text-charcoal/60 mb-1.5 block">
                Photo Upload
              </label>
              <div className="border-2 border-dashed border-charcoal/20 rounded-md py-10 flex flex-col items-center justify-center gap-2 text-center bg-ivory-dim/40">
                <UploadCloud size={26} className="text-charcoal/30" />
                <p className="text-sm text-charcoal/55">Drag and drop gallery images here, or click to browse</p>
                <p className="text-xs text-charcoal/35">JPG, PNG up to 10MB each</p>
              </div>
              <div className="mt-3 rounded-md bg-gold/10 border border-gold/30 px-4 py-2.5 text-xs text-gold-dim">
                Save the product first, then come back to upload photos.
              </div>
            </div>
          </div>
        </FormCard>

        {/* 9. SEO Fields */}
        <FormCard
          number={9}
          title="SEO Fields"
          subtitle="Helps clients find this product through search."
          highlight
        >
          <div className="grid grid-cols-1 gap-5">
            <FormField label="SEO Title" hint={`${form.seoTitle.length}/60 characters`}>
              <input
                className={inputClass}
                maxLength={60}
                placeholder="e.g. Kanjeevaram Emerald Zari Silk Saree | Unique Boutique"
                value={form.seoTitle}
                onChange={(e) => set("seoTitle", e.target.value)}
              />
            </FormField>
            <FormField label="Meta Description" hint={`${form.metaDescription.length}/160 characters`}>
              <textarea
                rows={3}
                maxLength={160}
                className={textareaClass}
                placeholder="A short, search-friendly description of this saree..."
                value={form.metaDescription}
                onChange={(e) => set("metaDescription", e.target.value)}
              />
            </FormField>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField label="URL Slug" hint="Auto-generated from product name; edit if needed.">
                <div className="flex items-center text-sm border border-charcoal/15 rounded-md overflow-hidden">
                  <span className="px-3 py-2.5 bg-charcoal/5 text-charcoal/40 text-xs shrink-0">
                    uniqueboutique.in/shop/
                  </span>
                  <input
                    className="flex-1 px-2 py-2.5 focus:outline-none"
                    value={form.urlSlug}
                    onChange={(e) => set("urlSlug", slugify(e.target.value))}
                  />
                </div>
              </FormField>
              <FormField label="Focus Keywords" hint="Comma-separated">
                <input
                  className={inputClass}
                  placeholder="e.g. kanjeevaram saree, zari silk saree"
                  value={form.focusKeywords}
                  onChange={(e) => set("focusKeywords", e.target.value)}
                />
              </FormField>
            </div>
          </div>
        </FormCard>
      </div>

      {/* Sticky action bar */}
      <div className="fixed bottom-0 left-60 right-0 bg-white border-t border-charcoal/10 px-8 py-4 flex items-center justify-end gap-3 z-20">
        <button
          type="button"
          onClick={() => router.push("/admin/products")}
          className="px-6 py-3 text-[13px] tracking-wide uppercase border border-charcoal/20 text-charcoal/70 rounded-md hover:bg-charcoal/5 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="px-7 py-3 text-[13px] tracking-wide uppercase bg-gold text-forest-deep font-medium rounded-md hover:bg-gold-soft transition-colors disabled:opacity-60 flex items-center gap-2"
        >
          {submitting && <Loader2 size={15} className="animate-spin" />}
          {submitting ? "Creating..." : "Create Product"}
        </button>
      </div>
    </form>
  );
}
