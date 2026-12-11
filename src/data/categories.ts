import { photos, type ImageAsset } from "./images";

export type CategorySlug = "necklaces" | "earrings" | "bangles" | "bridal-sets";

export interface Category {
  slug: CategorySlug;
  name: string;
  /** One-line description, as written on the live site. */
  summary: string;
  seoTitle: string;
  seoDescription: string;
  /** Intro paragraphs for the collection page. */
  intro: readonly string[];
  image: ImageAsset;
}

export const categories: readonly Category[] = [
  {
    slug: "necklaces",
    name: "Necklaces",
    summary: "Chokers, long haarams and pendant sets, from everyday to festive.",
    seoTitle: "Imitation Necklaces: Chokers, Haarams & Pendant Sets",
    seoDescription:
      "Browse imitation necklaces from Vagmi Fashions: chokers, long haarams and pendant sets for everyday and festive wear. Message us for photos, videos and prices.",
    intro: [
      "From a simple pendant set for daily wear to a statement choker for a festival, every necklace here is chosen piece by piece for its finish, comfort and shine.",
      "Tell us the neckline and outfit you are wearing it with and we will help you pick the right length and style.",
    ],
    image: photos["gold-tone-necklace-chandbali-set"],
  },
  {
    slug: "earrings",
    name: "Earrings",
    summary: "Jhumkas, chandbalis, studs and hoops in gold-tone, oxidised and kundan finishes.",
    seoTitle: "Imitation Earrings: Jhumkas, Chandbalis, Studs & Hoops",
    seoDescription:
      "Shop jhumkas, chandbalis, studs and hoops from Vagmi Fashions in gold-tone, oxidised and kundan finishes. Photos and videos on request.",
    intro: [
      "Jhumkas and chandbalis for festive and wedding dressing, studs and hoops for every day: our earrings come in gold-tone, oxidised and kundan finishes.",
      "Ask us for a close-up photo or a short video to see a pair properly before you decide.",
    ],
    image: photos["earrings-pearl-chandbali-worn"],
  },
  {
    slug: "bangles",
    name: "Bangles",
    summary: "Single kadas and full bangle sets to match your saree or lehenga.",
    seoTitle: "Imitation Bangles & Kadas",
    seoDescription:
      "Explore single kadas and full bangle sets from Vagmi Fashions, chosen to match your saree or lehenga. Message us for photos, videos and prices.",
    intro: [
      "Pick a single statement kada or a full set of bangles to go with your saree or lehenga.",
      "Share your outfit colours and the occasion and we will suggest sets that sit well with them.",
    ],
    image: photos["bangles-ornate-gold-stack"],
  },
  {
    slug: "bridal-sets",
    name: "Bridal Sets",
    summary: "Complete sets with necklace, earrings, maang tikka and more for your big day.",
    seoTitle: "Imitation Bridal Jewellery Sets",
    seoDescription:
      "Complete bridal jewellery sets from Vagmi Fashions with necklace, earrings, maang tikka and more. Message us for photos, videos and prices.",
    intro: [
      "A bridal set brings the necklace, earrings, maang tikka and more together in one coordinated look for your big day.",
      "Planning a wedding? Tell us the outfit and the date and we will help you shortlist sets.",
    ],
    image: photos["bridal-sets-red-lehenga-bride"],
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
