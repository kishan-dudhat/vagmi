/** An optimised image produced by `npm run images` (see scripts/optimize-images.mjs). */
export interface ImageAsset {
  /** Public path without width suffix or extension, e.g. "/images/home/hero-kundan-bridal-portrait". */
  base: string;
  /** Widths that exist on disk as `${base}-${width}.avif` and `${base}-${width}.webp`. */
  widths: readonly number[];
  /** Intrinsic size of the original, used to reserve space and avoid layout shift. */
  width: number;
  height: number;
  alt: string;
}

/**
 * Every photograph used on the site. Add new ones by running `npm run images` and pasting the
 * printed entry here. Where each photo came from is recorded in images-src/SOURCES.md.
 */
export const photos = {
  "hero-kundan-bridal-portrait": { base: "/images/home/hero-kundan-bridal-portrait", widths: [480, 768, 1080, 1600, 2048], width: 2400, height: 3598, alt: "Smiling bride wearing a kundan choker, long necklace, maang tikka and jhumkas with a red and gold outfit" },
  "editorial-polki-bridal-portrait": { base: "/images/home/editorial-polki-bridal-portrait", widths: [480, 768, 1080, 1600, 2048], width: 2400, height: 3607, alt: "Woman in an ornate gold bridal necklace set with layered chains and traditional attire" },
  "brand-story-mehendi-hands-bangles": { base: "/images/home/brand-story-mehendi-hands-bangles", widths: [480, 768, 1080, 1600, 2000], width: 2000, height: 1333, alt: "Hands decorated with mehendi, wearing gold and red bangles with a silk sari border" },
  "earrings-pearl-chandbali-worn": { base: "/images/categories/earrings-pearl-chandbali-worn", widths: [480, 768, 1080, 1600], width: 1800, height: 2700, alt: "Close-up of gold chandbali-style earrings with pearl drops, worn on the ear" },
  "bangles-ornate-gold-stack": { base: "/images/categories/bangles-ornate-gold-stack", widths: [480, 768, 1080, 1600], width: 1800, height: 1200, alt: "Stack of ornate gold-tone bangles on a dark surface" },
  "bridal-sets-red-lehenga-bride": { base: "/images/categories/bridal-sets-red-lehenga-bride", widths: [480, 768, 1080, 1600], width: 1800, height: 2700, alt: "Woman in a red and gold bridal outfit wearing a necklace set" },
  "wedding-bride-red-sari": { base: "/images/lookbook/wedding-bride-red-sari", widths: [480, 768, 1080, 1600], width: 1800, height: 2700, alt: "Bride in a red wedding sari looking down, wearing a gold bridal necklace and maang tikka" },
  "festive-pink-sari-gold-jewellery": { base: "/images/lookbook/festive-pink-sari-gold-jewellery", widths: [480, 768, 1080, 1600], width: 1800, height: 2696, alt: "Woman in a pink sari wearing gold necklaces, jhumkas and bangles for a festive look" },
  "everyday-jhumka-white-kurta": { base: "/images/lookbook/everyday-jhumka-white-kurta", widths: [480, 768, 1080, 1600], width: 1800, height: 3199, alt: "Woman in a white kurta wearing statement jhumka earrings" },
  "green-sari-temple-necklace": { base: "/images/lookbook/green-sari-temple-necklace", widths: [480, 768, 1080, 1600], width: 1800, height: 2699, alt: "Woman in a green sari wearing a long antique-gold temple necklace" },
  "gold-tone-pearl-haaram": { base: "/images/products/gold-tone-pearl-haaram", widths: [480, 768, 1080, 1600], width: 1800, height: 1800, alt: "Long gold-tone haaram with pearl fringe and a stone-set pendant on a red background" },
  "kundan-temple-necklace-set": { base: "/images/products/kundan-temple-necklace-set", widths: [480, 768, 1080, 1600], width: 1800, height: 1013, alt: "Gold necklace with red and white stones in a temple-jewellery style" },
  "antique-gold-temple-necklace": { base: "/images/products/antique-gold-temple-necklace", widths: [480, 768, 1080, 1600], width: 1800, height: 1247, alt: "Antique-gold temple necklace with a round pendant and beaded chain" },
  "kundan-square-pendant-set": { base: "/images/products/kundan-square-pendant-set", widths: [480, 768, 1080, 1600], width: 1800, height: 2703, alt: "Kundan-style square pendant necklace and matching earrings displayed on a mannequin bust" },
  "american-diamond-necklace-set": { base: "/images/products/american-diamond-necklace-set", widths: [480, 768, 1080, 1600], width: 1800, height: 2704, alt: "Stone-studded necklace and drop earrings displayed on a green mannequin bust" },
  "gold-tone-necklace-chandbali-set": { base: "/images/products/gold-tone-necklace-chandbali-set", widths: [480, 768, 1080, 1600], width: 1800, height: 2699, alt: "Gold-tone necklace set with matching chandbali earrings on a mannequin bust" },
  "gold-tone-paisley-jhumkas": { base: "/images/products/gold-tone-paisley-jhumkas", widths: [480, 768, 1080, 1600], width: 1800, height: 2234, alt: "Pair of gold-tone paisley-shaped jhumka earrings on black fabric" },
  "oxidised-two-tone-jhumkas": { base: "/images/products/oxidised-two-tone-jhumkas", widths: [480, 768, 1080, 1600], width: 1800, height: 1954, alt: "Pair of oxidised silver and gold two-tone jhumka earrings with pearl drops" },
  "ruby-stone-drop-earrings": { base: "/images/products/ruby-stone-drop-earrings", widths: [480, 768, 1080, 1600], width: 1800, height: 2413, alt: "Pair of drop earrings with ruby-coloured and clear stones on a wooden table" },
  "gold-tone-stud-earrings": { base: "/images/products/gold-tone-stud-earrings", widths: [480, 768, 1080, 1600], width: 1800, height: 1800, alt: "Pair of gold-tone stud earrings with clear stones resting on stone" },
  "red-stone-bangle-pair": { base: "/images/products/red-stone-bangle-pair", widths: [480, 768, 1080, 1600], width: 1800, height: 1800, alt: "Pair of gold-tone bangles on a velvet cushion" },
  "gold-tone-carved-kada": { base: "/images/products/gold-tone-carved-kada", widths: [480, 768, 1080, 1600], width: 1800, height: 1200, alt: "Gold-tone carved kada bangle on dark charcoal pieces" },
  "ruby-stone-bangle-set": { base: "/images/products/ruby-stone-bangle-set", widths: [480, 768, 1080, 1600], width: 1800, height: 1267, alt: "Gold-tone bangle set studded with red stones" },
  "stone-studded-bangle-pair": { base: "/images/products/stone-studded-bangle-pair", widths: [480, 768, 1080, 1600], width: 1800, height: 2546, alt: "Pair of stone-studded bangles on a table" },
  "gold-tone-crystal-bangles": { base: "/images/products/gold-tone-crystal-bangles", widths: [480, 768, 1080, 1600], width: 1800, height: 1800, alt: "Pair of gold-tone bangles with crystal detail on a wooden box" },
  "antique-gold-kada-pair": { base: "/images/products/antique-gold-kada-pair", widths: [480, 768, 1080, 1600], width: 1800, height: 1200, alt: "Pair of antique-gold kadas with dark inlay" },
  "gold-tone-bridal-necklace-set": { base: "/images/products/gold-tone-bridal-necklace-set", widths: [480, 768, 1080, 1600], width: 1800, height: 1200, alt: "Gold-tone bridal jewellery set with necklace and earrings laid on a table" },
  "kundan-bridal-set-ruby-emerald": { base: "/images/products/kundan-bridal-set-ruby-emerald", widths: [480, 768, 1080, 1600], width: 1800, height: 1800, alt: "Bridal jewellery set with ruby and emerald-coloured stones" },
  "pastel-kundan-bridal-set": { base: "/images/products/pastel-kundan-bridal-set", widths: [480, 768, 1080, 1600], width: 1800, height: 1800, alt: "Pastel-toned kundan necklace and earring set on a marble tile" },
  "temple-pendant-bridal-set": { base: "/images/products/temple-pendant-bridal-set", widths: [480, 768, 1080, 1600], width: 1800, height: 1201, alt: "Antique-gold temple pendant necklace set with beaded chain" },
} as const satisfies Record<string, ImageAsset>;

export type PhotoKey = keyof typeof photos;
