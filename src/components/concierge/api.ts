import type { Message, OrderCardData } from "./conversation";
import type { Product } from "@/lib/products";

const API_URL = import.meta.env.VITE_BOT_API_URL || "http://localhost:5001/api/chat";

const UNBXD_API_KEY =
  import.meta.env.VITE_UNBXD_API_KEY || "37f115f6e5be2ec3398ced955d9cefba";

const UNBXD_SITE_KEY =
  import.meta.env.VITE_UNBXD_SITE_KEY || "ss-unbxd-aapac-AzaFashions---prod63501740738885";

const UNBXD_UID =
  import.meta.env.VITE_UNBXD_UID || "uid-1776776251840-71457";

const UNBXD_ROWS = Number(import.meta.env.VITE_UNBXD_ROWS || 8);

const ORDER_IMAGE_URL =
  "https://static3.azafashions.com/tr:w-200/uploads/product_gallery/1771064916507_1.jpg";

const UNBXD_FIELDS = [
  "designerName",
  "designerUrl",
  "imageUrl",
  "isExclusive",
  "parentDesignerId",
  "priceOnRequest",
  "uniqueId",
  "productUrl",
  "customizable",
  "isOutOfStock",
  "title",
  "rts",
  "rtsRow",
  "rtsUsa",
  "sellingPrice",
  "sellingPriceRow",
  "sellingPriceUsa",
  "price",
  "priceRow",
  "priceUsa",
  "discount",
  "discountRow",
  "discountUsa",
  "isClearanceStock",
  "isClearanceStockRow",
  "isClearanceStockUsa",
  "sizeActToken",
  "doctype",
  "categoryPath1",
  "categoryPath2",
  "categorySeoUrl",
  "productLabel",
  "socialTags",
  "colorVariantsToken",
  "designerNameTxtAr",
  "titleTxtAr",
  "level1CategoryName",
  "level2CategoryName",
  "level3CategoryNames",
  "breadcrumbLinks",
  "audience",
].join(",");

const DUMMY_ACTIVE_ORDER = {
  order_id: 725409,
  sub_order_id: 1365591,
  customer_order_no: "EYOCHF24",
  product_title: "Chanderi Silk Pre-Draped Saree with Embroidered Blouse",
  designer_name: "ISADAA BY ROTNA DUTT",
  size: "M",
  created_at: "2026-04-28",
  shipping_country: "India",
  customer_status: "PROCESSING",
  console_status: "PROCESSING",
  status: "Your order is processing.",
  expected_shipping_date: "2026-05-06",
  expected_delivery_date: "2026-05-10",
  tracking_link: "",
  shipment_history: [],
  refund_status: "",
  return_eligibility: "",
  phone: "+91-9044097007",
  shipping_email: "customer@example.com",
  products: [
    {
      name: "Chanderi Silk Pre-Draped Saree with Embroidered Blouse",
      product_title: "Chanderi Silk Pre-Draped Saree with Embroidered Blouse",
      image_url: ORDER_IMAGE_URL,
      price: "",
      stock_type: "",
      inward_status: "",
    },
  ],
};

type FilterToApply = {
  filter_name?: string;
  facet_name?: string;
  values?: string[];
};

export type BotApiResponse = {
  chat_id?: string;
  reply?: string;
  customer_reply?: string | null;
  filter_decision?: {
    filters_to_apply?: FilterToApply[];
  };
  followup_question?: {
    ask?: boolean;
    question?: string;
    options?: string[];
  };
  decision?: {
    card?: OrderCardData;
  };
  metadata?: {
    order_card?: OrderCardData;
    follow_up_asked?: boolean;
    extracted_filters?: unknown[];
  };
};

type UnbxdProduct = {
  uniqueId?: string;
  title?: string;
  designerName?: string;
  imageUrl?: string | string[];
  productUrl?: string;
  price?: number | string;
  sellingPrice?: number | string;
  discount?: number | string;
  isOutOfStock?: boolean | string;
};

type UnbxdResponse = {
  response?: {
    products?: UnbxdProduct[];
  };
};

export function getOrCreateChatId() {
  const id = `chat_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  if (typeof window === "undefined") {
    return id;
  }

  const existing = window.localStorage.getItem("aza_chat_id");
  if (existing) return existing;

  window.localStorage.setItem("aza_chat_id", id);
  return id;
}

export function buildChatThread(messages: Message[]) {
  return messages
    .filter((m) => m.text)
    .map((m) => ({
      from: m.role === "user" ? "customer" : "agent",
      message: m.text || "",
      datetime: new Date().toISOString(),
    }));
}

export function getReplyText(response: BotApiResponse) {
  return response.reply || response.customer_reply || "";
}

export function getOrderCard(response: BotApiResponse) {
  return response.metadata?.order_card || response.decision?.card;
}

export function getFollowupOptions(response: BotApiResponse) {
  return response.followup_question?.ask
    ? response.followup_question.options || []
    : [];
}

function firstValue(value?: string | string[]) {
  if (Array.isArray(value)) return value[0] || "";
  return value || "";
}

function formatINR(value?: number | string) {
  if (value === undefined || value === null || value === "") return "";

  const num = Number(value);
  if (Number.isNaN(num) || num <= 0) return "";

  return `₹${num.toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;
}

function toNumber(value?: number | string) {
  if (value === undefined || value === null || value === "") return 0;
  const num = Number(value);
  return Number.isNaN(num) ? 0 : num;
}

function toBoolean(value?: boolean | string) {
  if (typeof value === "boolean") return value;
  return String(value).toLowerCase() === "true";
}

function normalizeProductUrl(url?: string) {
  if (!url) return undefined;
  if (url.startsWith("http")) return url;
  return `https://www.azafashions.com${url.startsWith("/") ? "" : "/"}${url}`;
}

function safeProductId(product: UnbxdProduct) {
  return (
    product.uniqueId ||
    product.productUrl ||
    product.title ||
    `product_${Math.random().toString(36).slice(2, 10)}`
  );
}

function mapUnbxdProduct(product: UnbxdProduct): Product {
  const mrp = toNumber(product.price);
  const selling = toNumber(product.sellingPrice) || mrp;
  const discount = toNumber(product.discount);

  const computedDiscount =
    discount ||
    (mrp > selling && selling > 0
      ? Math.round(((mrp - selling) / mrp) * 100)
      : 0);

  return {
    id: safeProductId(product),
    designerName: product.designerName || "Aza Fashions",
    title: product.title?.trim() || "Curated style",
    image: firstValue(product.imageUrl),
    mrp: formatINR(mrp),
    sellingPrice: formatINR(selling),
    discountPercent: computedDiscount,
    url: normalizeProductUrl(product.productUrl),
    isOutOfStock: toBoolean(product.isOutOfStock),
  };
}

function buildUnbxdFilter(filter: FilterToApply) {
  const facet = filter.facet_name;
  const value = String((filter.values || []).filter(Boolean)[0] || "");

  if (!facet || !value) return "";

  const normalizedValue = value
    .toLowerCase()
    .replace(/,/g, "")
    .replace(/₹/g, "")
    .replace(/[–—]/g, "-")
    .trim();

  const priceMatch = normalizedValue.match(/(\d+)\s*(?:-|to)\s*(\d+)/);
  const belowMatch = normalizedValue.match(
    /(?:below|under|upto|up to|less than)\s*(\d+)/,
  );

  const isPriceFilter =
    facet === "sellingPrice" ||
    facet === "sellingPrice_uFilter" ||
    facet === "price" ||
    facet === "price_uFilter" ||
    filter.filter_name?.toLowerCase() === "price";

  if (isPriceFilter) {
    if (priceMatch) {
      return `sellingPrice:[${priceMatch[1]} TO ${priceMatch[2]}]`;
    }

    if (belowMatch) {
      return `sellingPrice:[0 TO ${belowMatch[1]}]`;
    }

    if (/^\d+$/.test(normalizedValue)) {
      return `sellingPrice:[0 TO ${normalizedValue}]`;
    }
  }

  return `${facet}:"${value}"`;
}



function isSalesResponse(response: BotApiResponse) {
  return Boolean(response.filter_decision?.filters_to_apply);
}

export async function fetchSalesProducts(response: BotApiResponse) {
  if (!isSalesResponse(response)) return [];

  const url = new URL(
    `https://search.unbxd.io/${UNBXD_API_KEY}/${UNBXD_SITE_KEY}/search`,
  );

  url.searchParams.set("q", "*");
  url.searchParams.set("rows", String(UNBXD_ROWS));
  url.searchParams.set("page", "1");
  url.searchParams.set("facet.multiselect", "true");
  url.searchParams.set("selectedfacet", "true");
  url.searchParams.set("facet", "true");
  url.searchParams.set("fields", UNBXD_FIELDS);
  url.searchParams.set("uid", UNBXD_UID);
  url.searchParams.set("user-type", "repeat");
  url.searchParams.set("stats", "sellingPrice");
  url.searchParams.append("stats", "discount");
  url.searchParams.set("boost", "pow(blendedPopularityWebIn,2)");

  response.filter_decision?.filters_to_apply
    ?.map(buildUnbxdFilter)
    .filter(Boolean)
    .forEach((filter) => url.searchParams.append("filter", filter));

  const unbxdResponse = await fetch(url.toString());
  if (!unbxdResponse.ok) {
    throw new Error(`Unbxd API failed with ${unbxdResponse.status}`);
  }

  const data = (await unbxdResponse.json()) as UnbxdResponse;
  return (data.response?.products || []).map(mapUnbxdProduct).filter((p) => p.image);
}

export async function sendToBot(params: {
  text: string;
  userId: string;
  chatId: string;
  messages: Message[];
}) {
  const payload = {
    chat_id: params.chatId,
    message: params.text,
    user_id: params.userId,
    channel_data: {
      chat_id: params.chatId,
      channel: "web",
      country: "India",
      chat_thread: buildChatThread(params.messages),
      // In production, replace this with the logged-in customer's active orders.
      // The UI sends active_orders on every turn so the support bot has context
      // even when the customer asks a short follow-up like "what about this one?".
      active_orders: [DUMMY_ACTIVE_ORDER],
    },
  };

  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Bot API failed with ${response.status}`);
  }

  return (await response.json()) as BotApiResponse;
}
