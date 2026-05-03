import blazer from "@/assets/product-blazer.jpg";
import dress from "@/assets/product-dress.jpg";
import coat from "@/assets/product-coat.jpg";
import heels from "@/assets/product-heels.jpg";
import bag from "@/assets/product-bag.jpg";
import sweater from "@/assets/product-sweater.jpg";
import trousers from "@/assets/product-trousers.jpg";

export type Product = {
  id: string;
  designerName: string;
  title: string;
  image: string;
  mrp: string;
  sellingPrice: string;
  discountPercent: number;
  url?: string;
  isOutOfStock?: boolean;
};

export const PRODUCTS: Record<string, Product> = {
  blazer: {
    id: "blazer",
    designerName: "Maison Auré",
    title: "Double-Breasted Wool Blazer",
    image: blazer,
    mrp: "€1,890",
    sellingPrice: "€1,890",
    discountPercent: 0,
  },
  dress: {
    id: "dress",
    designerName: "Atelier Lune",
    title: "Bias-Cut Silk Slip Gown",
    image: dress,
    mrp: "€1,420",
    sellingPrice: "€1,420",
    discountPercent: 0,
  },
  coat: {
    id: "coat",
    designerName: "Maison Auré",
    title: "Camel Cashmere Overcoat",
    image: coat,
    mrp: "€2,650",
    sellingPrice: "€2,650",
    discountPercent: 0,
  },
  heels: {
    id: "heels",
    designerName: "Sergio Vela",
    title: "Pointed-Toe Leather Pumps",
    image: heels,
    mrp: "€720",
    sellingPrice: "€720",
    discountPercent: 0,
  },
  bag: {
    id: "bag",
    designerName: "Cassa Nera",
    title: "Structured Leather Tote",
    image: bag,
    mrp: "€1,980",
    sellingPrice: "€1,980",
    discountPercent: 0,
  },
  sweater: {
    id: "sweater",
    designerName: "Maison Auré",
    title: "Ribbed Cashmere Roll-Neck",
    image: sweater,
    mrp: "€640",
    sellingPrice: "€640",
    discountPercent: 0,
  },
  trousers: {
    id: "trousers",
    designerName: "Atelier Lune",
    title: "High-Waist Wool Trousers",
    image: trousers,
    mrp: "€780",
    sellingPrice: "€780",
    discountPercent: 0,
  },
};

export const ALL_PRODUCTS = Object.values(PRODUCTS);