"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  SlidersHorizontal,
  ChevronDown,
  X,
  Grid3X3,
  LayoutGrid,
  Search,
  Star,
} from "lucide-react";
import { PRODUCTS, ALL_BRANDS } from "@/data/products";
import { CATEGORY_LABELS } from "@/data/navigation";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { cn, formatINR } from "@/lib/utils";
import type { CategorySlug } from "@/types/store";

const CATEGORIES: CategorySlug[] = [
  "men",
  "women",
  "kids",
  "footwear",
  "watches",
  "bags",
  "accessories",
  "beauty",
];

const PRICE_PRESETS = [
  { id: "under-2500", label: "Under ₹2,500", min: 0, max: 2500 },
  { id: "2500-5000", label: "₹2,500 – ₹5,000", min: 2500, max: 5000 },
  { id: "5000-10000", label: "₹5,000 – ₹10,000", min: 5000, max: 10000 },
  { id: "10000-plus", label: "Above ₹10,000", min: 10000, max: 100000 },
];

const COLOR_FAMILIES = [
  { id: "black", label: "Onyx & Charcoal", hex: "#202124", match: ["onyx", "charcoal", "obsidian", "noir", "black", "midnight"] },
  { id: "ivory", label: "Ivory & Chalk", hex: "#EFECE6", match: ["ivory", "chalk", "white", "alabaster", "oatmeal", "pearl"] },
  { id: "blue", label: "Indigo & Slate", hex: "#2E4968", match: ["indigo", "slate", "blue", "navy", "denim"] },
  { id: "brown", label: "Cognac & Tan", hex: "#8B5232", match: ["cognac", "tan", "chestnut", "espresso", "sand", "caramel", "walnut", "tortoise", "havana", "earth"] },
  { id: "terracotta", label: "Terracotta & Crimson", hex: "#9E5A35", match: ["terracotta", "crimson", "sindoor", "rose", "garnet", "plum"] },
  { id: "green", label: "Emerald & Sage", hex: "#2D6A4F", match: ["emerald", "sage", "jade", "olive"] },
  { id: "gold", label: "Gold & Silver", hex: "#C8A978", match: ["gold", "champagne", "silver", "steel", "saffron"] },
];

const SIZE_GROUPS = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "38",
  "40",
  "42",
  "UK 7",
  "UK 8",
  "UK 9",
  "UK 10",
  "3-4Y",
  "5-6Y",
  "7-8Y",
  "Free Size",
  "One Size",
];

type SortKey =
  | "featured"
  | "newest"
  | "popular"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "discount";

export function CatalogueClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const urlCategory = searchParams.get("category") ?? "";
  const urlBrand = searchParams.get("brand") ?? "";
  const urlQuery = searchParams.get("q") ?? "";
  const urlTag = searchParams.get("tag") ?? "";
  const urlSort = (searchParams.get("sort") as SortKey) || "featured";

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    urlCategory ? [urlCategory] : []
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>(
    urlBrand ? [urlBrand] : []
  );
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedPricePreset, setSelectedPricePreset] = useState<string>("");
  const [customMin, setCustomMin] = useState<string>("");
  const [customMax, setCustomMax] = useState<string>("");
  const [minRating, setMinRating] = useState<number>(0);
  const [minDiscount, setMinDiscount] = useState<number>(0);
  const [localQuery, setLocalQuery] = useState<string>(urlQuery);
  const [sortBy, setSortBy] = useState<SortKey>(urlSort);
  const [gridCols, setGridCols] = useState<3 | 4>(3);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    category: true,
    price: true,
    brand: true,
    size: true,
    color: true,
    rating: true,
    discount: false,
  });

  // Sync URL navigation changes into filter state
  useEffect(() => {
    setSelectedCategories(urlCategory ? [urlCategory] : []);
    setSelectedBrands(urlBrand ? [urlBrand] : []);
    setLocalQuery(urlQuery);
    if (urlSort) setSortBy(urlSort);
  }, [urlCategory, urlBrand, urlQuery, urlSort]);

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleInList = (
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    value: string
  ) => {
    setter(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedPricePreset("");
    setCustomMin("");
    setCustomMax("");
    setMinRating(0);
    setMinDiscount(0);
    setLocalQuery("");
    setSortBy("featured");
    router.replace("/shop", { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = localQuery.trim().toLowerCase();
    const preset = PRICE_PRESETS.find((p) => p.id === selectedPricePreset);
    const minP = customMin ? Number(customMin) : preset ? preset.min : 0;
    const maxP = customMax ? Number(customMax) : preset ? preset.max : Infinity;

    const list = PRODUCTS.filter((p) => {
      if (urlTag === "new" && !p.isNewArrival) return false;
      if (urlTag === "bestseller" && !p.isBestseller) return false;
      if (urlTag === "trending" && !p.isTrending) return false;

      if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) {
        return false;
      }
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) {
        return false;
      }
      if (p.price < minP || p.price > maxP) {
        return false;
      }
      if (selectedSizes.length > 0) {
        const hasSize = selectedSizes.some((s) => p.sizes.includes(s));
        if (!hasSize) return false;
      }
      if (selectedColors.length > 0) {
        const productColorText = p.colors
          .map((c) => c.name.toLowerCase())
          .join(" ");
        const matchesColor = selectedColors.some((cid) => {
          const fam = COLOR_FAMILIES.find((f) => f.id === cid);
          return fam?.match.some((kw) => productColorText.includes(kw));
        });
        if (!matchesColor) return false;
      }
      if (minRating > 0 && p.rating < minRating) {
        return false;
      }
      if (minDiscount > 0 && p.discountPercent < minDiscount) {
        return false;
      }
      if (q) {
        const hay =
          `${p.name} ${p.brand} ${p.category} ${p.subcategory} ${p.shortDescription} ${p.material}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        sorted.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case "discount":
        sorted.sort((a, b) => b.discountPercent - a.discountPercent);
        break;
      case "newest":
        sorted.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
        break;
      default:
        break;
    }
    return sorted;
  }, [
    urlTag,
    selectedCategories,
    selectedBrands,
    selectedSizes,
    selectedColors,
    selectedPricePreset,
    customMin,
    customMax,
    minRating,
    minDiscount,
    localQuery,
    sortBy,
  ]);

  // Dynamic editorial heading
  const pageTitle = useMemo(() => {
    if (localQuery.trim()) return `Search: "${localQuery.trim()}"`;
    if (selectedBrands.length === 1) return selectedBrands[0];
    if (selectedCategories.length === 1) {
      return `${CATEGORY_LABELS[selectedCategories[0]] ?? selectedCategories[0]} Collection`;
    }
    if (urlTag === "new") return "New Arrivals";
    if (urlTag === "bestseller") return "Bestselling Pieces";
    if (urlTag === "trending") return "Trending Styles";
    return "The Complete Catalogue";
  }, [localQuery, selectedBrands, selectedCategories, urlTag]);

  const activeChips: Array<{ label: string; onRemove: () => void }> = [];
  selectedCategories.forEach((c) =>
    activeChips.push({
      label: CATEGORY_LABELS[c] ?? c,
      onRemove: () => setSelectedCategories((p) => p.filter((x) => x !== c)),
    })
  );
  selectedBrands.forEach((b) =>
    activeChips.push({
      label: b,
      onRemove: () => setSelectedBrands((p) => p.filter((x) => x !== b)),
    })
  );
  selectedSizes.forEach((s) =>
    activeChips.push({
      label: `Size: ${s}`,
      onRemove: () => setSelectedSizes((p) => p.filter((x) => x !== s)),
    })
  );
  selectedColors.forEach((cid) => {
    const fam = COLOR_FAMILIES.find((f) => f.id === cid);
    if (fam) {
      activeChips.push({
        label: fam.label,
        onRemove: () => setSelectedColors((p) => p.filter((x) => x !== cid)),
      });
    }
  });
  if (selectedPricePreset) {
    const p = PRICE_PRESETS.find((x) => x.id === selectedPricePreset);
    if (p) {
      activeChips.push({
        label: p.label,
        onRemove: () => setSelectedPricePreset(""),
      });
    }
  }
  if (customMin || customMax) {
    activeChips.push({
      label: `₹${customMin || "0"} – ₹${customMax || "Max"}`,
      onRemove: () => {
        setCustomMin("");
        setCustomMax("");
      },
    });
  }
  if (minRating > 0) {
    activeChips.push({
      label: `${minRating}★ & above`,
      onRemove: () => setMinRating(0),
    });
  }
  if (minDiscount > 0) {
    activeChips.push({
      label: `${minDiscount}%+ Off`,
      onRemove: () => setMinDiscount(0),
    });
  }
  if (localQuery.trim()) {
    activeChips.push({
      label: `"${localQuery.trim()}"`,
      onRemove: () => setLocalQuery(""),
    });
  }

  const filterSidebarContent = (
    <div className="space-y-5">
      {/* Inline Catalogue Search */}
      <div className="relative">
        <Search className="size-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          placeholder="Filter within results..."
          aria-label="Filter catalogue by keyword"
          className="w-full h-10 pl-9 pr-3 bg-surface border border-border text-xs text-ink placeholder:text-ink-muted focus:outline-none focus:border-ink"
        />
      </div>

      {/* Category Filter */}
      <FilterAccordion
        title="Category"
        open={openSections.category}
        onToggle={() => toggleSection("category")}
      >
        <div className="space-y-2">
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat).length;
            const checked = selectedCategories.includes(cat);
            return (
              <label
                key={cat}
                className="flex items-center justify-between gap-2 text-xs cursor-pointer group"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      toggleInList(selectedCategories, setSelectedCategories, cat)
                    }
                    className="size-3.5 accent-ink"
                  />
                  <span
                    className={cn(
                      "transition-colors",
                      checked ? "font-semibold text-ink" : "text-ink-secondary group-hover:text-ink"
                    )}
                  >
                    {CATEGORY_LABELS[cat]}
                  </span>
                </span>
                <span className="text-[11px] text-ink-muted tabular-price">
                  ({count})
                </span>
              </label>
            );
          })}
        </div>
      </FilterAccordion>

      {/* Price Filter */}
      <FilterAccordion
        title="Price"
        open={openSections.price}
        onToggle={() => toggleSection("price")}
      >
        <div className="space-y-2">
          {PRICE_PRESETS.map((preset) => {
            const active = selectedPricePreset === preset.id;
            return (
              <label
                key={preset.id}
                className="flex items-center gap-2.5 text-xs cursor-pointer"
              >
                <input
                  type="radio"
                  name="price-preset"
                  checked={active}
                  onChange={() => {
                    setSelectedPricePreset(active ? "" : preset.id);
                    setCustomMin("");
                    setCustomMax("");
                  }}
                  className="size-3.5 accent-ink"
                />
                <span className={active ? "font-semibold text-ink" : "text-ink-secondary"}>
                  {preset.label}
                </span>
              </label>
            );
          })}

          <div className="pt-2 grid grid-cols-2 gap-2">
            <input
              type="number"
              min={0}
              value={customMin}
              onChange={(e) => {
                setCustomMin(e.target.value);
                setSelectedPricePreset("");
              }}
              placeholder="Min ₹"
              aria-label="Minimum price in rupees"
              className="h-9 px-2.5 bg-surface border border-border text-xs text-ink focus:outline-none focus:border-ink tabular-price"
            />
            <input
              type="number"
              min={0}
              value={customMax}
              onChange={(e) => {
                setCustomMax(e.target.value);
                setSelectedPricePreset("");
              }}
              placeholder="Max ₹"
              aria-label="Maximum price in rupees"
              className="h-9 px-2.5 bg-surface border border-border text-xs text-ink focus:outline-none focus:border-ink tabular-price"
            />
          </div>
        </div>
      </FilterAccordion>

      {/* Brand Houses */}
      <FilterAccordion
        title="Brand House"
        open={openSections.brand}
        onToggle={() => toggleSection("brand")}
      >
        <div className="space-y-2">
          {ALL_BRANDS.map((brand) => {
            const count = PRODUCTS.filter((p) => p.brand === brand).length;
            const checked = selectedBrands.includes(brand);
            return (
              <label
                key={brand}
                className="flex items-center justify-between gap-2 text-xs cursor-pointer group"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleInList(selectedBrands, setSelectedBrands, brand)}
                    className="size-3.5 accent-ink"
                  />
                  <span
                    className={cn(
                      "transition-colors",
                      checked ? "font-semibold text-ink" : "text-ink-secondary group-hover:text-ink"
                    )}
                  >
                    {brand}
                  </span>
                </span>
                <span className="text-[11px] text-ink-muted tabular-price">
                  ({count})
                </span>
              </label>
            );
          })}
        </div>
      </FilterAccordion>

      {/* Sizes (Wrapping Chips) */}
      <FilterAccordion
        title="Size"
        open={openSections.size}
        onToggle={() => toggleSection("size")}
      >
        <div className="flex flex-wrap gap-1.5">
          {SIZE_GROUPS.map((size) => {
            const active = selectedSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleInList(selectedSizes, setSelectedSizes, size)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-all duration-150",
                  active
                    ? "bg-slate text-surface border-slate"
                    : "bg-surface text-ink-secondary border-border hover:border-ink hover:text-ink"
                )}
              >
                {size}
              </button>
            );
          })}
        </div>
      </FilterAccordion>

      {/* Colours */}
      <FilterAccordion
        title="Colour"
        open={openSections.color}
        onToggle={() => toggleSection("color")}
      >
        <div className="space-y-2">
          {COLOR_FAMILIES.map((cf) => {
            const active = selectedColors.includes(cf.id);
            return (
              <button
                key={cf.id}
                type="button"
                onClick={() => toggleInList(selectedColors, setSelectedColors, cf.id)}
                className={cn(
                  "w-full flex items-center gap-2.5 py-1 text-left text-xs transition-colors",
                  active ? "font-semibold text-ink" : "text-ink-secondary hover:text-ink"
                )}
              >
                <span
                  className={cn(
                    "size-4 rounded-full border shrink-0",
                    active ? "ring-2 ring-ink ring-offset-1 border-ink" : "border-ink/25"
                  )}
                  style={{ backgroundColor: cf.hex }}
                />
                <span>{cf.label}</span>
              </button>
            );
          })}
        </div>
      </FilterAccordion>

      {/* Customer Rating */}
      <FilterAccordion
        title="Customer Rating"
        open={openSections.rating}
        onToggle={() => toggleSection("rating")}
      >
        <div className="space-y-2">
          {[4.8, 4.5, 4.0].map((r) => {
            const active = minRating === r;
            return (
              <button
                key={r}
                type="button"
                onClick={() => setMinRating(active ? 0 : r)}
                className={cn(
                  "w-full flex items-center gap-2 py-1 text-xs text-left",
                  active ? "font-semibold text-ink" : "text-ink-secondary hover:text-ink"
                )}
              >
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-sage-soft text-sage font-semibold tabular-price">
                  {r.toFixed(1)} <Star className="size-2.5 fill-current" />
                </span>
                <span>&amp; above</span>
              </button>
            );
          })}
        </div>
      </FilterAccordion>

      {/* Discount */}
      <FilterAccordion
        title="Discount"
        open={openSections.discount}
        onToggle={() => toggleSection("discount")}
      >
        <div className="space-y-2">
          {[35, 30, 25].map((d) => {
            const active = minDiscount === d;
            return (
              <label
                key={d}
                className="flex items-center gap-2.5 text-xs cursor-pointer"
              >
                <input
                  type="radio"
                  name="discount-filter"
                  checked={active}
                  onChange={() => setMinDiscount(active ? 0 : d)}
                  className="size-3.5 accent-ink"
                />
                <span className={active ? "font-semibold text-ink" : "text-ink-secondary"}>
                  {d}% Off or more
                </span>
              </label>
            );
          })}
        </div>
      </FilterAccordion>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-8 lg:py-10">
      {/* Breadcrumb & Header */}
      <nav aria-label="Breadcrumb" className="text-xs text-ink-muted flex items-center gap-2">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <span>/</span>
        <span className="text-ink font-medium">{pageTitle}</span>
      </nav>

      <div className="mt-4 pb-6 border-b border-border flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-ink leading-tight">
            {pageTitle}
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-1.5 tabular-price">
            Showing {filteredProducts.length} of {PRODUCTS.length} curated pieces
          </p>
        </div>

        {/* Sort + Density + Mobile Filter Trigger */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden h-10 px-4 bg-surface border border-border text-xs font-semibold uppercase tracking-[0.12em] text-ink inline-flex items-center gap-2"
          >
            <SlidersHorizontal className="size-3.5" />
            Refine ({activeChips.length})
          </button>

          {/* Desktop Grid Toggle */}
          <div className="hidden lg:inline-flex items-center rounded-xl overflow-hidden border border-border bg-surface">
            <button
              type="button"
              onClick={() => setGridCols(3)}
              className={cn(
                "h-10 px-3 inline-flex items-center justify-center transition-colors",
                gridCols === 3 ? "bg-ink text-surface" : "text-ink-muted hover:text-ink"
              )}
              aria-label="3 column grid"
              aria-pressed={gridCols === 3}
            >
              <Grid3X3 className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setGridCols(4)}
              className={cn(
                "h-10 px-3 inline-flex items-center justify-center transition-colors border-l border-border",
                gridCols === 4 ? "bg-ink text-surface" : "text-ink-muted hover:text-ink"
              )}
              aria-label="4 column grid"
              aria-pressed={gridCols === 4}
            >
              <LayoutGrid className="size-4" />
            </button>
          </div>

          {/* Sort Select */}
          <div className="flex items-center gap-2 rounded-xl bg-surface border border-border pl-3.5 pr-1 h-10">
            <label
              htmlFor="sort-catalogue"
              className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
            >
              Sort
            </label>
            <select
              id="sort-catalogue"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="h-full bg-transparent text-xs font-semibold text-ink focus:outline-none pr-2"
            >
              <option value="featured">Featured</option>
              <option value="popular">Popularity</option>
              <option value="newest">Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
              <option value="discount">Highest Discount</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeChips.length > 0 && (
        <div className="py-4 flex flex-wrap items-center gap-2 border-b border-border">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted mr-1">
            Active:
          </span>
          {activeChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.onRemove}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-border hover:border-ink text-xs text-ink transition-colors"
            >
              <span>{chip.label}</span>
              <X className="size-3 text-ink-muted" />
            </button>
          ))}
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-xs font-semibold uppercase tracking-[0.12em] text-terracotta hover:underline ml-2"
          >
            Clear All
          </button>
        </div>
      )}

      {/* Main Split: Left Filter Sidebar + Product Grid */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside
          aria-label="Refine Catalogue"
          className="hidden lg:block lg:col-span-3 sticky top-24 rounded-2xl bg-surface border border-border p-5"
        >
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-border">
            <h2 className="font-editorial text-2xl font-medium text-ink">
              Refine By
            </h2>
            {activeChips.length > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-[11px] font-semibold uppercase tracking-[0.12em] text-terracotta hover:underline"
              >
                Reset
              </button>
            )}
          </div>
          {filterSidebarContent}
        </aside>

        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="bg-surface border border-border p-12 text-center">
              <p className="font-editorial text-3xl text-ink">
                No pieces match your current refinement
              </p>
              <p className="text-sm text-ink-muted mt-2 max-w-md mx-auto">
                Try clearing a price range, colour, or size filter to view more
                pieces from our curated houses.
              </p>
              <Button
                variant="primary"
                size="md"
                onClick={clearAllFilters}
                className="mt-6"
              >
                Reset All Filters
              </Button>
            </div>
          ) : (
            <div
              className={cn(
                "grid grid-cols-2 gap-4 sm:gap-5",
                gridCols === 4 ? "md:grid-cols-3 xl:grid-cols-4" : "md:grid-cols-3"
              )}
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Slide-Over Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-ink/55 backdrop-blur-[2px] flex justify-end"
            onClick={() => setMobileFiltersOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-[88%] max-w-[380px] h-full bg-surface flex flex-col shadow-[var(--shadow-drawer)]"
            >
              <div className="px-5 h-16 border-b border-border flex items-center justify-between">
                <h2 className="font-editorial text-2xl font-medium text-ink">
                  Refine By
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="size-9 inline-flex items-center justify-center text-ink"
                  aria-label="Close filters"
                >
                  <X className="size-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">
                {filterSidebarContent}
              </div>
              <div className="p-4 border-t border-border bg-canvas grid grid-cols-2 gap-2.5">
                <Button variant="outline" size="md" onClick={clearAllFilters}>
                  Reset All
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => setMobileFiltersOpen(false)}
                >
                  Show {filteredProducts.length} Items
                </Button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterAccordion({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-border pb-4">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="w-full flex items-center justify-between py-1 text-left"
      >
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
          {title}
        </span>
        <ChevronDown
          className={cn(
            "size-4 text-ink-muted transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>
      {open && <div className="pt-3">{children}</div>}
    </div>
  );
}
