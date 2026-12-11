import { categories } from "./categories";
import type { ImageAsset } from "./images";

export interface NavItem {
  label: string;
  href: string;
  children?: readonly { label: string; href: string; image?: ImageAsset }[];
}

const collectionLinks = categories.map((category) => ({
  label: category.name,
  href: `/collections/${category.slug}/`,
  image: category.image,
}));

/** The main menu: centred in the header on desktop, listed in the slide-out menu on mobile. */
export const mainNav: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Shop", href: "/shop/" },
  { label: "Collections", href: "/collections/", children: collectionLinks },
  { label: "New Arrivals", href: "/new-arrivals/" },
  { label: "Contact Us", href: "/contact/" },
];

export const footerShopLinks = [
  { label: "All designs", href: "/shop/" },
  { label: "New arrivals", href: "/new-arrivals/" },
] as const;

export const footerCompanyLinks = [
  { label: "About us", href: "/about/" },
  { label: "Contact us", href: "/contact/" },
] as const;

export { collectionLinks };
