import { photos, type ImageAsset } from "./images";
import type { Occasion } from "./products";

/** Occasion-led styling tiles on the home page. Each links to the shop filtered by occasion. */
export interface Look {
  occasion: Occasion;
  title: string;
  text: string;
  image: ImageAsset;
  /** Keeps the face and jewellery in frame when the portrait is cropped. */
  focus: string;
}

export const looks: readonly Look[] = [
  {
    occasion: "Wedding",
    title: "Wedding",
    text: "Bridal sets, chokers and statement necklaces.",
    image: photos["wedding-bride-red-sari"],
    focus: "50% 30%",
  },
  {
    occasion: "Festive",
    title: "Festive",
    text: "Jhumkas, layered necklaces and bangles for celebrations.",
    image: photos["festive-pink-sari-gold-jewellery"],
    focus: "50% 28%",
  },
  {
    occasion: "Everyday",
    title: "Everyday",
    text: "Light, comfortable pieces you can wear again and again.",
    image: photos["everyday-jhumka-white-kurta"],
    focus: "50% 30%",
  },
];
