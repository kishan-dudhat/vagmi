import { siteConfig } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";

const MAX_MESSAGE_LENGTH = 1500;

/**
 * True once a real number is configured. Guards against an empty or placeholder number (such as
 * 9999999999) so the site never offers a WhatsApp link that would reach a stranger or nobody.
 */
export function isWhatsappConfigured(): boolean {
  const digits: string = siteConfig.whatsapp.number;
  const national = digits.replace(/^91/, "");
  return /^\d{11,15}$/.test(digits) && !/^(\d)\1+$/.test(national);
}

/** Builds a wa.me link. The message is length-limited and fully URL-encoded. */
export function whatsappUrl(message: string): string {
  const text = message.trim().slice(0, MAX_MESSAGE_LENGTH);
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

export const whatsappMessages = {
  general: "Hi Vagmi Fashions, I’d like to see your latest jewellery",
  occasion: "Hi Vagmi Fashions, I’m looking for jewellery for a special occasion",
  notFound: "Hi Vagmi Fashions, I’m looking for a design I couldn’t find on your website",
  category: (categoryName: string) => `Hi Vagmi Fashions, please share your ${categoryName.toLowerCase()} collection`,
  product: (name: string, slug: string) =>
    `Hi Vagmi Fashions, I’d like to know more about the ${name}. Could you share photos, videos and the price? ${absoluteUrl(`/products/${slug}/`)}`,
};
