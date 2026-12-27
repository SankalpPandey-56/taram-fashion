"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  ChevronRight,
  Check,
  Sparkles,
} from "lucide-react";
import { MAIN_NAV_CATEGORIES, TRENDING_SEARCHES } from "@/data/navigation";
import { PRODUCTS, BRAND_HOUSES } from "@/data/products";
import { useStore } from "@/context/store-context";
import { ScrollProgressBar } from "@/components/motion/scroll-progress";
import { cn, formatINR } from "@/lib/utils";

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { bagCount, wishlist, setMiniBagOpen, pushToast } = useStore();

  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveMega(null);
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setActiveMega(null);
        setMobileMenuOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { products: [], brands: [] };
    const products = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    ).slice(0, 6);
    const brands = BRAND_HOUSES.filter((b) =>
      b.name.toLowerCase().includes(q)
    ).slice(0, 4);
    return { products, brands };
  }, [searchQuery]);

  const activeCategoryData = MAIN_NAV_CATEGORIES.find(
    (c) => c.label === activeMega
  );

  const handleMegaEnter = (label: string) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setActiveMega(label);
  };

  const handleMegaLeave = () => {
    closeTimerRef.current = setTimeout(() => setActiveMega(null), 160);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setSearchOpen(false);
    router.push(`/shop?q=${encodeURIComponent(q)}`);
  };

  const handleCopyPromo = () => {
    navigator.clipboard?.writeText("TARAM20").catch(() => {});
    setCopiedCode(true);
    pushToast("Code TARAM20 Copied", "Apply at Shopping Bag for 20% off orders ₹2,499+.", "success");
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <>
      {/* Promotional Announcement Bar */}
      <div className="bg-slate text-surface text-[13px]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 h-10 flex items-center justify-between gap-4">
          <p className="hidden md:block text-surface/85">
            Free delivery across India on orders of ₹1,999 or more
          </p>
          <div className="flex items-center gap-2.5 mx-auto md:mx-0 whitespace-nowrap">
            <span className="text-surface/95">
              <span className="sm:hidden">20% off first order</span>
              <span className="hidden sm:inline">20% off first order over ₹2,499</span>
            </span>
            <button
              type="button"
              onClick={handleCopyPromo}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-full border border-surface/35 px-3 py-0.5 text-[13px] font-medium text-surface hover:bg-surface hover:text-slate transition-colors"
              aria-label="Copy coupon code TARAM20"
            >
              {copiedCode ? (
                <>
                  <Check className="size-3.5" /> Copied
                </>
              ) : (
                "TARAM20"
              )}
            </button>
          </div>
          <div className="hidden lg:flex items-center gap-5 text-surface/85">
            <Link href="/shop?tag=new" className="hover:text-surface transition-colors">
              New arrivals
            </Link>
            <Link href="/bag" className="hover:text-surface transition-colors">
              Bag
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Brand Header */}
      <header
        className={cn(
          "sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-border transition-shadow duration-200",
          scrolled && "shadow-[var(--shadow-header)]"
        )}
        onMouseLeave={handleMegaLeave}
      >
        <ScrollProgressBar />
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-4">
          {/* Left: Mobile Trigger + Brand Wordmark */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden size-10 -ml-2 inline-flex items-center justify-center text-ink hover:bg-studio transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="size-5" />
            </button>

            <Link
              href="/"
              className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="TARAM Home"
            >
              <span
                className="size-2.5 rotate-45 bg-terracotta transition-transform duration-300 group-hover:rotate-90"
                aria-hidden="true"
              />
              <span className="font-editorial text-2xl sm:text-[28px] font-semibold tracking-[0.26em] text-ink leading-none">
                TARAM
              </span>
            </Link>
          </div>

          {/* Center: Main Category Navigation */}
          <nav
            aria-label="Main Categories"
            className="hidden lg:flex items-center gap-1 xl:gap-2 h-full"
          >
            {MAIN_NAV_CATEGORIES.map((cat) => {
              const isOpen = activeMega === cat.label;
              return (
                <div
                  key={cat.label}
                  className="h-full flex items-center"
                  onMouseEnter={() => handleMegaEnter(cat.label)}
                >
                  <Link
                    href={cat.href}
                    className={cn(
                      "relative px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                      isOpen ? "text-terracotta" : "text-ink hover:text-terracotta"
                    )}
                  >
                    {cat.label}
                    {isOpen && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3 -bottom-[21px] h-[2px] bg-terracotta"
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                  </Link>
                </div>
              );
            })}
            <Link
              href="/shop"
              onMouseEnter={() => setActiveMega(null)}
              className="px-3 py-2 text-sm font-medium whitespace-nowrap text-terracotta hover:text-terracotta-dark transition-colors"
            >
              Catalogue
            </Link>
          </nav>

          {/* Right: Search + Wishlist + Bag */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden md:flex items-center gap-2.5 h-10 w-52 xl:w-64 px-4 rounded-full bg-studio/80 border border-border text-ink-muted text-xs hover:border-ink/40 hover:bg-surface transition-all duration-200 text-left"
              aria-label="Search TARAM catalogue"
            >
              <Search className="size-3.5 shrink-0 text-ink-secondary" />
              <span className="truncate flex-1">Search styles, houses...</span>
              <kbd className="hidden xl:inline-block rounded-full text-[10px] font-medium px-2 py-0.5 bg-surface border border-border text-ink-muted">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="md:hidden size-10 rounded-full inline-flex items-center justify-center text-ink hover:bg-studio transition-colors"
              aria-label="Search"
            >
              <Search className="size-[19px]" />
            </button>

            <Link
              href="/wishlist"
              className="relative size-10 rounded-full inline-flex items-center justify-center text-ink hover:bg-studio transition-colors"
              aria-label={`Wishlist (${wishlist.length} saved)`}
            >
              <Heart className="size-[19px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 rounded-full bg-terracotta text-surface text-[10px] font-bold flex items-center justify-center tabular-price">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMiniBagOpen(true)}
              className="relative size-10 rounded-full inline-flex items-center justify-center text-ink hover:bg-studio transition-colors"
              aria-label={`Shopping bag (${bagCount} items)`}
            >
              <ShoppingBag className="size-[19px]" />
              {bagCount > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 rounded-full bg-ink text-surface text-[10px] font-bold flex items-center justify-center tabular-price">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop Mega-Menu */}
        <AnimatePresence>
          {activeCategoryData && (
            <motion.div
              key={activeCategoryData.label}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              onMouseEnter={() => handleMegaEnter(activeCategoryData.label)}
              onMouseLeave={handleMegaLeave}
              className="hidden lg:block absolute inset-x-0 top-full bg-surface border-b border-border shadow-[var(--shadow-popover)]"
            >
              <div className="mx-auto max-w-[1400px] px-10 py-8 grid grid-cols-12 gap-8">
                <div className="col-span-8 grid grid-cols-3 gap-8">
                  {activeCategoryData.columns.map((col) => (
                    <div key={col.title}>
                      <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-muted mb-3.5 pb-2 border-b border-border">
                        {col.title}
                      </h3>
                      <ul className="space-y-2.5">
                        {col.links.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={() => setActiveMega(null)}
                              className="group inline-flex items-center gap-2 text-[13px] text-ink-secondary hover:text-ink transition-colors"
                            >
                              <span>{item.label}</span>
                              {item.badge && (
                                <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] bg-terracotta-soft text-terracotta">
                                  {item.badge}
                                </span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Editorial Spotlight Card */}
                <Link
                  href={activeCategoryData.featured.href}
                  onClick={() => setActiveMega(null)}
                  className="col-span-4 group relative rounded-2xl overflow-hidden bg-studio border border-border flex flex-col justify-end min-h-[220px]"
                >
                  <img
                    src={activeCategoryData.featured.image}
                    alt={activeCategoryData.featured.title}
                    className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent" />
                  <div className="relative p-5 text-surface">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-surface/80">
                      {activeCategoryData.featured.eyebrow}
                    </span>
                    <p className="font-editorial text-2xl font-medium mt-1 leading-tight">
                      {activeCategoryData.featured.title}
                    </p>
                    <p className="text-xs text-surface/80 mt-1 line-clamp-2">
                      {activeCategoryData.featured.subtitle}
                    </p>
                    <span className="inline-flex items-center gap-1.5 mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-surface group-hover:translate-x-1 transition-transform">
                      Explore Edit <ArrowRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Instant Live Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-[2px] flex flex-col"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="bg-surface border-b border-border shadow-[var(--shadow-popover)] max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-10 py-6">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex items-center gap-3 border-b-2 border-ink pb-3"
                >
                  <Search className="size-5 text-ink shrink-0" />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search linen shirts, sarees, leather loafers, watches, perfumes..."
                    className="flex-1 bg-transparent text-base sm:text-lg text-ink placeholder:text-ink-muted focus:outline-none"
                    aria-label="Search products and brands"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="text-xs uppercase tracking-[0.12em] text-ink-muted hover:text-ink px-2"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="size-9 inline-flex items-center justify-center text-ink hover:bg-studio transition-colors"
                    aria-label="Close search"
                  >
                    <X className="size-5" />
                  </button>
                </form>

                {/* Live Results or Trending */}
                {!searchQuery.trim() ? (
                  <div className="pt-6 pb-2 grid md:grid-cols-12 gap-8">
                    <div className="md:col-span-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-muted mb-3">
                        Trending Searches
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {TRENDING_SEARCHES.map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => {
                              setSearchOpen(false);
                              router.push(`/shop?q=${encodeURIComponent(term)}`);
                            }}
                            className="px-3.5 py-1.5 rounded-full text-xs bg-studio hover:bg-ink hover:text-surface text-ink border border-border transition-colors"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="md:col-span-7">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-muted mb-3">
                        Curated Houses
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {BRAND_HOUSES.slice(0, 6).map((b) => (
                          <Link
                            key={b.id}
                            href={`/shop?brand=${encodeURIComponent(b.name)}`}
                            onClick={() => setSearchOpen(false)}
                            className="p-3 rounded-xl border border-border hover:border-ink transition-colors bg-canvas/60"
                          >
                            <p className="text-xs font-bold uppercase tracking-[0.1em] text-ink">
                              {b.name}
                            </p>
                            <p className="text-[11px] text-ink-muted mt-0.5 truncate">
                              {b.specialty}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="pt-6 pb-2">
                    {searchMatches.products.length === 0 ? (
                      <div className="py-10 text-center">
                        <p className="font-editorial text-2xl text-ink">
                          No pieces matched &ldquo;{searchQuery}&rdquo;
                        </p>
                        <p className="text-sm text-ink-muted mt-1">
                          Try searching for Linen, Saree, Loafers, Watch, Tote, or Perfume.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-5">
                        {searchMatches.brands.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted mr-1">
                              Houses:
                            </span>
                            {searchMatches.brands.map((b) => (
                              <Link
                                key={b.id}
                                href={`/shop?brand=${encodeURIComponent(b.name)}`}
                                onClick={() => setSearchOpen(false)}
                                className="px-2.5 py-1 text-xs font-medium border border-border bg-studio hover:border-ink"
                              >
                                {b.name}
                              </Link>
                            ))}
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          {searchMatches.products.map((product) => (
                            <Link
                              key={product.id}
                              href={`/product/${product.slug}`}
                              onClick={() => setSearchOpen(false)}
                              className="flex items-center gap-3.5 p-2.5 rounded-xl border border-border hover:border-ink transition-colors bg-canvas/40"
                            >
                              <div className="w-14 h-[70px] rounded-lg shrink-0 bg-studio overflow-hidden">
                                <img
                                  src={product.images[0]}
                                  alt={product.name}
                                  className="size-full object-cover"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-terracotta truncate">
                                  {product.brand}
                                </p>
                                <p className="text-xs font-medium text-ink truncate mt-0.5">
                                  {product.name}
                                </p>
                                <div className="flex items-center gap-2 mt-1 tabular-price">
                                  <span className="text-xs font-bold text-ink">
                                    {formatINR(product.price)}
                                  </span>
                                  <span className="text-[11px] line-through text-ink-muted">
                                    {formatINR(product.mrp)}
                                  </span>
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>

                        <div className="pt-2 border-t border-border flex justify-end">
                          <button
                            type="button"
                            onClick={handleSearchSubmit}
                            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:text-terracotta"
                          >
                            View all results for &ldquo;{searchQuery}&rdquo;
                            <ArrowRight className="size-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden bg-ink/55 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-[86%] max-w-[360px] h-full bg-surface flex flex-col shadow-[var(--shadow-drawer)]"
              aria-label="Mobile Navigation"
            >
              <div className="h-16 px-5 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="size-2 rotate-45 bg-terracotta" />
                  <span className="font-editorial text-2xl font-semibold tracking-[0.24em]">
                    TARAM
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="size-10 -mr-2 inline-flex items-center justify-center text-ink"
                  aria-label="Close navigation menu"
                >
                  <X className="size-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
                <div className="space-y-1">
                  {MAIN_NAV_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.label}
                      href={cat.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between py-3.5 border-b border-border text-sm font-semibold uppercase tracking-[0.14em] text-ink"
                    >
                      <span>{cat.label}</span>
                      <ChevronRight className="size-4 text-ink-muted" />
                    </Link>
                  ))}
                  <Link
                    href="/shop"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-3.5 border-b border-border text-sm font-semibold uppercase tracking-[0.14em] text-terracotta"
                  >
                    <span>Shop Full Catalogue</span>
                    <Sparkles className="size-4" />
                  </Link>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-muted mb-3">
                    Quick Links
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      href="/shop?tag=new"
                      onClick={() => setMobileMenuOpen(false)}
                      className="p-3 bg-studio text-xs font-semibold text-ink text-center"
                    >
                      New Arrivals
                    </Link>
                    <Link
                      href="/shop?tag=bestseller"
                      onClick={() => setMobileMenuOpen(false)}
                      className="p-3 bg-studio text-xs font-semibold text-ink text-center"
                    >
                      Bestsellers
                    </Link>
                    <Link
                      href="/wishlist"
                      onClick={() => setMobileMenuOpen(false)}
                      className="p-3 bg-studio text-xs font-semibold text-ink text-center"
                    >
                      Wishlist ({wishlist.length})
                    </Link>
                    <Link
                      href="/bag"
                      onClick={() => setMobileMenuOpen(false)}
                      className="p-3 bg-studio text-xs font-semibold text-ink text-center"
                    >
                      Bag ({bagCount})
                    </Link>
                  </div>
                </div>
              </div>

              <div className="p-5 bg-slate text-surface text-xs">
                <p className="font-semibold uppercase tracking-[0.14em]">
                  Use Code TARAM20
                </p>
                <p className="text-surface/75 mt-1">
                  Save 20% up to ₹1,200 on orders of ₹2,499+.
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
