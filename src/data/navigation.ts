import type { CategorySlug } from "@/types/store";

export interface MegaMenuColumn {
  title: string;
  links: Array<{ label: string; href: string; badge?: string }>;
}

export interface NavCategory {
  label: string;
  slug: CategorySlug | "lifestyle";
  href: string;
  columns: MegaMenuColumn[];
  featured: {
    eyebrow: string;
    title: string;
    subtitle: string;
    href: string;
    image: string;
  };
}

export const MAIN_NAV_CATEGORIES: NavCategory[] = [
  {
    label: "Men",
    slug: "men",
    href: "/shop?category=men",
    columns: [
      {
        title: "Western & Tailoring",
        links: [
          { label: "Linen & Cotton Shirts", href: "/shop?category=men&q=shirt" },
          { label: "Structured Blazers & Jackets", href: "/shop?category=men&q=jacket", badge: "New" },
          { label: "Tailored Trousers & Chinos", href: "/shop?category=men&q=trouser" },
          { label: "Knitwear & Overshirts", href: "/shop?category=men&q=knit" },
          { label: "Relaxed Tees & Polos", href: "/shop?category=men&q=tee" },
        ],
      },
      {
        title: "Festive & Ethnic",
        links: [
          { label: "Handloom Kurtas", href: "/shop?category=men&q=kurta" },
          { label: "Nehru & Bandhgala Jackets", href: "/shop?category=men&q=bandhgala", badge: "Edit" },
          { label: "All Men's Apparel", href: "/shop?category=men" },
        ],
      },
      {
        title: "Featured Houses",
        links: [
          { label: "Taram Atelier", href: "/shop?brand=Taram+Atelier" },
          { label: "Deccan Loom", href: "/shop?brand=Deccan+Loom" },
          { label: "Kora Studio", href: "/shop?brand=Kora+Studio" },
          { label: "Noor Craft", href: "/shop?brand=Noor+Craft" },
        ],
      },
    ],
    featured: {
      eyebrow: "MEN'S EDIT",
      title: "Architectural Linen & Tailoring",
      subtitle: "Breathable natural weaves cut for Indian summers and evening formals.",
      href: "/shop?category=men",
      image: "/images/campaigns/hero-main.jpg",
    },
  },
  {
    label: "Women",
    slug: "women",
    href: "/shop?category=women",
    columns: [
      {
        title: "Contemporary Wear",
        links: [
          { label: "Draped & Midi Dresses", href: "/shop?category=women&q=dress", badge: "New" },
          { label: "Tailored Blazers & Co-ords", href: "/shop?category=women&q=blazer" },
          { label: "Silk & Linen Tops", href: "/shop?category=women&q=top" },
          { label: "Wide-Leg Trousers", href: "/shop?category=women&q=trouser" },
        ],
      },
      {
        title: "Indian Craft & Festive",
        links: [
          { label: "Handwoven Sarees", href: "/shop?category=women&q=saree", badge: "Edit" },
          { label: "Artisanal Kurta Sets", href: "/shop?category=women&q=kurta" },
          { label: "Chanderi & Silk Drapes", href: "/shop?category=women&q=silk" },
          { label: "All Women's Wear", href: "/shop?category=women" },
        ],
      },
      {
        title: "Featured Houses",
        links: [
          { label: "Noor Craft", href: "/shop?brand=Noor+Craft" },
          { label: "Taram Atelier", href: "/shop?brand=Taram+Atelier" },
          { label: "Kora Studio", href: "/shop?brand=Kora+Studio" },
          { label: "Deccan Loom", href: "/shop?brand=Deccan+Loom" },
        ],
      },
    ],
    featured: {
      eyebrow: "THE INDIGO EDIT",
      title: "Modern Heritage Drapes",
      subtitle: "Chanderi silk, deep natural indigo, and antique brass zari.",
      href: "/shop?category=women",
      image: "/images/campaigns/indigo-craft.jpg",
    },
  },
  {
    label: "Kids",
    slug: "kids",
    href: "/shop?category=kids",
    columns: [
      {
        title: "Everyday & Play",
        links: [
          { label: "Organic Cotton Sets", href: "/shop?category=kids" },
          { label: "Linen Shirts & Dresses", href: "/shop?category=kids&q=cotton" },
          { label: "Layering & Knitwear", href: "/shop?category=kids&q=jacket" },
        ],
      },
      {
        title: "Festive Little Taram",
        links: [
          { label: "Festive Ethnic Sets", href: "/shop?category=kids&q=festive", badge: "New" },
          { label: "Shop All Kids", href: "/shop?category=kids" },
        ],
      },
      {
        title: "Featured Houses",
        links: [
          { label: "Little Taram", href: "/shop?brand=Little+Taram" },
          { label: "Kora Studio", href: "/shop?brand=Kora+Studio" },
        ],
      },
    ],
    featured: {
      eyebrow: "LITTLE TARAM",
      title: "Soft Organic Cottons",
      subtitle: "Breathable, dye-safe heirloom garments built for movement.",
      href: "/shop?category=kids",
      image: "/images/campaigns/hero-main.jpg",
    },
  },
  {
    label: "Footwear",
    slug: "footwear",
    href: "/shop?category=footwear",
    columns: [
      {
        title: "Men's & Women's Shoes",
        links: [
          { label: "Suede & Leather Loafers", href: "/shop?category=footwear&q=loafer", badge: "Bestseller" },
          { label: "Sculpted Court Sneakers", href: "/shop?category=footwear&q=sneaker" },
          { label: "Block Heels & Mules", href: "/shop?category=footwear&q=heel" },
          { label: "Chelsea & Ankle Boots", href: "/shop?category=footwear&q=boot" },
        ],
      },
      {
        title: "Shop By House",
        links: [
          { label: "Solis Footwear", href: "/shop?brand=Solis+Footwear" },
          { label: "Vayu Active", href: "/shop?brand=Vayu+Active" },
          { label: "All Footwear", href: "/shop?category=footwear" },
        ],
      },
    ],
    featured: {
      eyebrow: "SOLIS FOOTWEAR",
      title: "Hand-Lasted Leather & Suede",
      subtitle: "Cushioned footbeds crafted for long city days.",
      href: "/shop?category=footwear",
      image: "/images/campaigns/accessories-edit.jpg",
    },
  },
  {
    label: "Accessories",
    slug: "accessories",
    href: "/shop?category=accessories",
    columns: [
      {
        title: "Leather & Timepieces",
        links: [
          { label: "Watches & Chronographs", href: "/shop?category=watches", badge: "New" },
          { label: "Leather Totes & Satchels", href: "/shop?category=bags" },
          { label: "Crossbody & Weekenders", href: "/shop?category=bags&q=bag" },
        ],
      },
      {
        title: "Finishing Touches",
        links: [
          { label: "Acetate Sunglasses", href: "/shop?category=accessories&q=sunglass" },
          { label: "Sculptural Jewelry", href: "/shop?category=accessories&q=jewelry" },
          { label: "Woven Silk Scarves & Belts", href: "/shop?category=accessories" },
        ],
      },
      {
        title: "Featured Houses",
        links: [
          { label: "Raga Horology", href: "/shop?brand=Raga+Horology" },
          { label: "Sura Leather", href: "/shop?brand=Sura+Leather" },
          { label: "Taram Atelier", href: "/shop?brand=Taram+Atelier" },
        ],
      },
    ],
    featured: {
      eyebrow: "OBJECT EDIT",
      title: "Leather, Steel & Tortoiseshell",
      subtitle: "Architectural accessories designed to age with patina.",
      href: "/shop?category=bags",
      image: "/images/campaigns/accessories-edit.jpg",
    },
  },
  {
    label: "Lifestyle",
    slug: "beauty",
    href: "/shop?category=beauty",
    columns: [
      {
        title: "Beauty & Apothecary",
        links: [
          { label: "Artisanal Eau de Parfum", href: "/shop?category=beauty&q=parfum", badge: "New" },
          { label: "Botanical Serums & Skincare", href: "/shop?category=beauty&q=serum" },
          { label: "Home Fragrance & Grooming", href: "/shop?category=beauty" },
        ],
      },
      {
        title: "Explore More",
        links: [
          { label: "Mitti Apothecary", href: "/shop?brand=Mitti+Apothecary" },
          { label: "All Beauty & Lifestyle", href: "/shop?category=beauty" },
          { label: "Gift-Ready Sets", href: "/shop?tag=bestseller" },
        ],
      },
    ],
    featured: {
      eyebrow: "MITTI APOTHECARY",
      title: "Vetiver, Oud & Botanical Rituals",
      subtitle: "Small-batch Indian botanicals bottled in frosted apothecary glass.",
      href: "/shop?category=beauty",
      image: "/images/campaigns/accessories-edit.jpg",
    },
  },
];

export const TRENDING_SEARCHES = [
  "Linen Shirt",
  "Silk Saree",
  "Suede Loafers",
  "Chronograph Watch",
  "Leather Tote",
  "Oud Parfum",
  "Tailored Blazer",
  "Indigo Kurta",
];

export const CATEGORY_LABELS: Record<string, string> = {
  men: "Men",
  women: "Women",
  kids: "Kids",
  footwear: "Footwear",
  watches: "Watches",
  bags: "Bags",
  accessories: "Accessories",
  beauty: "Beauty & Lifestyle",
};
