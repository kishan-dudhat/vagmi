import { photos, type ImageAsset, type PhotoKey } from "./images";
import type { CategorySlug } from "./categories";

export type Finish = "Gold-tone" | "Oxidised" | "Kundan";
export type Occasion = "Everyday" | "Festive" | "Wedding";

export interface Product {
  slug: string;
  name: string;
  categorySlug: CategorySlug;
  /** Design type, e.g. "Jhumka". Uses only the types named on the live site. */
  type: string;
  finish: Finish;
  occasions: readonly Occasion[];
  shortDescription: string;
  description: string;
  /** Photography for this design; the first image is the main one. */
  images: readonly ImageAsset[];
  /** Price in INR. `null` shows "Price on request". */
  price: number | null;
  isNew: boolean;
  isFeatured: boolean;
  /**
   * True while this entry is a sample listing rather than a confirmed product.
   * Sample product pages are kept out of search engines and the sitemap.
   * Set to false (and add images and a price) when the client confirms a design.
   */
  isSample: boolean;
}

/**
 * SAMPLE CATALOG: structured stand-in data built only from the design types, finishes
 * and occasions named on the live site. It contains no prices, sizes, materials or
 * stock claims. Replace with the client's real designs and photos.
 */
const sample = { price: null, isSample: true } as const;
const pics = (...keys: PhotoKey[]) => keys.map((key) => photos[key]);

export const products: readonly Product[] = [
  {
    ...sample,
    images: pics("kundan-temple-necklace-set", "kundan-square-pendant-set"),
    slug: "kundan-choker-necklace",
    name: "Kundan Choker Necklace",
    categorySlug: "necklaces",
    type: "Choker",
    finish: "Kundan",
    occasions: ["Festive", "Wedding"],
    shortDescription: "A kundan-finish choker for festive and wedding dressing.",
    description:
      "A kundan-finish choker that sits close at the neckline, suited to festive and wedding dressing. Message us for photos, videos and the price.",
    isNew: true,
    isFeatured: false,
  },
  {
    ...sample,
    images: pics("gold-tone-pearl-haaram", "antique-gold-temple-necklace"),
    slug: "gold-tone-long-haaram",
    name: "Gold-tone Long Haaram",
    categorySlug: "necklaces",
    type: "Haaram",
    finish: "Gold-tone",
    occasions: ["Festive", "Wedding"],
    shortDescription: "A long gold-tone haaram for festive and wedding wear.",
    description:
      "A long haaram in a gold-tone finish, suited to festive and wedding wear. Message us for photos, videos and the price.",
    isNew: false,
    isFeatured: true,
  },
  {
    ...sample,
    images: pics("american-diamond-necklace-set"),
    slug: "oxidised-pendant-set",
    name: "Oxidised Pendant Set",
    categorySlug: "necklaces",
    type: "Pendant set",
    finish: "Oxidised",
    occasions: ["Everyday", "Festive"],
    shortDescription: "An oxidised pendant set for everyday and festive wear.",
    description:
      "A pendant set in an oxidised finish, easy to wear every day and to dress up for festivals. Message us for photos, videos and the price.",
    isNew: true,
    isFeatured: false,
  },
  {
    ...sample,
    images: pics("gold-tone-paisley-jhumkas"),
    slug: "gold-tone-jhumkas",
    name: "Gold-tone Jhumkas",
    categorySlug: "earrings",
    type: "Jhumka",
    finish: "Gold-tone",
    occasions: ["Festive", "Wedding"],
    shortDescription: "Gold-tone jhumkas for festive and wedding dressing.",
    description:
      "Jhumkas in a gold-tone finish, suited to festive and wedding dressing. Message us for photos, videos and the price.",
    isNew: true,
    isFeatured: false,
  },
  {
    ...sample,
    images: pics("earrings-pearl-chandbali-worn", "ruby-stone-drop-earrings"),
    slug: "kundan-chandbalis",
    name: "Kundan Chandbalis",
    categorySlug: "earrings",
    type: "Chandbali",
    finish: "Kundan",
    occasions: ["Wedding", "Festive"],
    shortDescription: "Kundan-finish chandbalis for weddings and festivals.",
    description:
      "Chandbali earrings in a kundan finish, suited to weddings and festivals. Message us for photos, videos and the price.",
    isNew: false,
    isFeatured: true,
  },
  {
    ...sample,
    images: pics("oxidised-two-tone-jhumkas"),
    slug: "oxidised-jhumkas",
    name: "Oxidised Jhumkas",
    categorySlug: "earrings",
    type: "Jhumka",
    finish: "Oxidised",
    occasions: ["Everyday"],
    shortDescription: "Oxidised jhumkas for everyday wear.",
    description:
      "Jhumkas in an oxidised finish, made for everyday wear. Message us for photos, videos and the price.",
    isNew: true,
    isFeatured: false,
  },
  {
    ...sample,
    images: pics("gold-tone-stud-earrings"),
    slug: "gold-tone-stud-earrings",
    name: "Gold-tone Stud Earrings",
    categorySlug: "earrings",
    type: "Studs",
    finish: "Gold-tone",
    occasions: ["Everyday"],
    shortDescription: "Gold-tone studs for everyday wear.",
    description:
      "Stud earrings in a gold-tone finish, made for everyday wear. Message us for photos, videos and the price.",
    isNew: false,
    isFeatured: false,
  },
  {
    ...sample,
    images: pics("gold-tone-carved-kada", "antique-gold-kada-pair"),
    slug: "gold-tone-kada",
    name: "Gold-tone Kada",
    categorySlug: "bangles",
    type: "Kada",
    finish: "Gold-tone",
    occasions: ["Everyday", "Festive"],
    shortDescription: "A single gold-tone kada for everyday and festive wear.",
    description:
      "A single kada in a gold-tone finish, for everyday wear or to match a saree or lehenga. Message us for photos, videos and the price.",
    isNew: true,
    isFeatured: false,
  },
  {
    ...sample,
    images: pics("ruby-stone-bangle-set", "red-stone-bangle-pair"),
    slug: "kundan-bangle-set",
    name: "Kundan Bangle Set",
    categorySlug: "bangles",
    type: "Bangle set",
    finish: "Kundan",
    occasions: ["Wedding", "Festive"],
    shortDescription: "A full kundan bangle set for weddings and festivals.",
    description:
      "A full bangle set in a kundan finish, chosen to match a saree or lehenga at weddings and festivals. Message us for photos, videos and the price.",
    isNew: false,
    isFeatured: true,
  },
  {
    ...sample,
    images: pics("stone-studded-bangle-pair", "gold-tone-crystal-bangles"),
    slug: "oxidised-bangle-set",
    name: "Oxidised Bangle Set",
    categorySlug: "bangles",
    type: "Bangle set",
    finish: "Oxidised",
    occasions: ["Everyday", "Festive"],
    shortDescription: "An oxidised bangle set for everyday and festive wear.",
    description:
      "A full bangle set in an oxidised finish, for everyday wear and festive dressing. Message us for photos, videos and the price.",
    isNew: true,
    isFeatured: false,
  },
  {
    ...sample,
    images: pics("kundan-bridal-set-ruby-emerald", "pastel-kundan-bridal-set"),
    slug: "kundan-bridal-set",
    name: "Kundan Bridal Set",
    categorySlug: "bridal-sets",
    type: "Bridal set",
    finish: "Kundan",
    occasions: ["Wedding"],
    shortDescription: "A coordinated kundan bridal set with maang tikka.",
    description:
      "A coordinated bridal set in a kundan finish, with necklace, earrings and maang tikka for your big day. Message us for photos, videos and the price.",
    isNew: false,
    isFeatured: true,
  },
  {
    ...sample,
    images: pics("gold-tone-bridal-necklace-set", "temple-pendant-bridal-set"),
    slug: "gold-tone-bridal-set",
    name: "Gold-tone Bridal Set",
    categorySlug: "bridal-sets",
    type: "Bridal set",
    finish: "Gold-tone",
    occasions: ["Wedding"],
    shortDescription: "A coordinated gold-tone bridal set.",
    description:
      "A coordinated bridal set in a gold-tone finish, with necklace, earrings and more for your big day. Message us for photos, videos and the price.",
    isNew: false,
    isFeatured: true,
  },
];
