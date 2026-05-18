import { ALL_PRODUCTS, PRODUCTS, type Product } from "@/lib/products";

export type OrderCardData = {
  image_url?: string;
  product_name?: string;
  designer_name?: string;
  order_no?: string;
  sub_id?: string;
  tracking_link?: string;
};

export type Message = {
  id: string;
  role: "user" | "assistant";
  text?: string | null;
  products?: Product[];
  pills?: string[];
  followupQuestion?: {
    ask?: boolean;
    question?: string;
    options?: string[];
  };
  orderCard?: OrderCardData;
  contactCard?: {
    whatsapp?: string;
    india_call?: string;
    international_call?: string;
    email?: string;
  };
  filterDecision?: {
    search_term?: string;
    filters_to_apply?: unknown[];
  } | null;
};

export const INITIAL_MESSAGES: Message[] = [
  {
    id: "m-welcome",
    role: "assistant",
    text: "Hi! Welcome to Aza Fashions. How may I assist you today?",
    pills: [
      "Wedding guest outfits",
      "Ready to ship",
      "Mehendi / Haldi",
      "Bridal wear",
      "Order status",
      "Just browsing",
    ],
  },
];

type Reply = Omit<Message, "id" | "role">;

const lower = (s: string) => s.toLowerCase();

export function buildReply(input: string): Reply {
  const q = lower(input);

  if (/(evening|gala|event|dinner|wedding|cocktail)/.test(q)) {
    return {
      text: "Lovely. For an evening occasion I'd lean into something fluid and quietly dramatic. May I ask your budget range so I can curate accordingly?",
      pills: ["Under €1,000", "€1,000 – €2,000", "€2,000 – €3,500", "Open"],
    };
  }
  if (/(work|office|professional|tailor)/.test(q)) {
    return {
      text: "A tailored foundation, then. Here are three pieces our clients return for season after season — endlessly versatile.",
      products: [PRODUCTS.blazer, PRODUCTS.trousers, PRODUCTS.sweater],
      pills: ["Show me dresses", "More tailoring", "Add shoes"],
    };
  }
  if (/(weekend|casual|relax|cozy|knit|sweater)/.test(q)) {
    return {
      text: "Soft, considered, effortless. A few weekend favourites:",
      products: [PRODUCTS.sweater, PRODUCTS.coat, PRODUCTS.trousers],
      pills: ["In another colour", "Pair with shoes", "Show outerwear"],
    };
  }
  if (/(gift|present|surprise)/.test(q)) {
    return {
      text: "How thoughtful. Who is the piece for, and is there a category they'd most appreciate?",
      pills: ["Accessories", "Knitwear", "An iconic bag", "Surprise me"],
    };
  }
  if (/(bag|tote|handbag|accessor)/.test(q)) {
    return {
      text: "A signature piece — investment-worthy. This one is hand-finished in Florence:",
      products: [PRODUCTS.bag, PRODUCTS.heels],
      pills: ["See more bags", "Match an outfit"],
    };
  }
  if (/(shoe|heel|pump|boot)/.test(q)) {
    return {
      text: "A classic kitten-heel pump elevates almost anything. Worth considering:",
      products: [PRODUCTS.heels, PRODUCTS.bag],
      pills: ["Lower heel", "Show flats", "Style with a dress"],
    };
  }
  if (/(coat|outerwear|jacket|winter)/.test(q)) {
    return {
      text: "Outerwear is the gesture that defines the silhouette. A few of our finest:",
      products: [PRODUCTS.coat, PRODUCTS.blazer],
      pills: ["In black", "Longer length", "Show full look"],
    };
  }
  if (/(dress|gown|slip)/.test(q)) {
    return {
      text: "Three quietly elegant options — each photographs beautifully under low light:",
      products: [PRODUCTS.dress, PRODUCTS.heels, PRODUCTS.bag],
      pills: ["Style the full look", "Another silhouette", "In black"],
    };
  }
  if (/(under €?1[,.]?000|budget|affordable|cheaper)/.test(q)) {
    return {
      text: "Of course. A few refined pieces under €1,000:",
      products: [PRODUCTS.sweater, PRODUCTS.heels, PRODUCTS.trousers],
      pills: ["Show evening pieces", "Knitwear only", "Surprise me"],
    };
  }
  if (/(€?1[,.]?000.*€?2[,.]?000|1k|mid)/.test(q)) {
    return {
      text: "An exquisite range. These three are favourites of our stylists:",
      products: [PRODUCTS.dress, PRODUCTS.blazer, PRODUCTS.bag],
      pills: ["Style the full look", "Only dresses", "Add accessories"],
    };
  }
  if (/(2[,.]?000|3[,.]?500|open|any|premium|luxury)/.test(q)) {
    return {
      text: "Wonderful. May I present our most coveted pieces this season:",
      products: [PRODUCTS.coat, PRODUCTS.dress, PRODUCTS.bag, PRODUCTS.blazer],
      pills: ["Build a full look", "Tell me about this coat", "Show evening"],
    };
  }
  if (/(full look|outfit|style|complete|pair)/.test(q)) {
    return {
      text: "A complete silhouette — head to toe, considered:",
      products: [PRODUCTS.blazer, PRODUCTS.trousers, PRODUCTS.heels, PRODUCTS.bag],
      pills: ["Swap the trousers", "In ivory", "Save this look"],
    };
  }
  if (/(brows|just look|recommend|suggest|show)/.test(q)) {
    return {
      text: "A few of this season's most-loved arrivals:",
      products: ALL_PRODUCTS.slice(0, 5),
      pills: ["Tailoring", "Evening", "Knitwear", "Accessories"],
    };
  }

  return {
    text: "Tell me a little more — the occasion, a colour you favour, or a silhouette you'd like to explore. I'll curate from there.",
    pills: ["An evening look", "Workwear", "Knitwear", "Show bestsellers"],
  };
}