/**
 * Single source of truth for brand facts used across the site.
 *
 * Everything here was taken from the current live site (vagmifashions.in).
 * Items marked TODO(client) must be confirmed before launch.
 */
/** The brand's phone and WhatsApp number: country code 91 plus the 10-digit mobile number. */
const phoneDigits = "919898520977";

export const siteConfig = {
  name: "Vagmi Fashions",
  tagline: "Imitation Jewellery",
  url: "https://vagmifashions.in",
  locale: "en_IN",
  description:
    "Imitation jewellery chosen piece by piece: necklaces, jhumkas, earrings, bangles and bridal sets. Photos and videos on request, delivery across India.",
  // TODO(client): confirm this address is monitored.
  email: "hello@vagmifashions.in",
  // TODO(client): confirm this is the brand's own Instagram account.
  instagram: { handle: "@vagmifashions", url: "https://instagram.com/vagmifashions" },
  phone: {
    /** Shown on the website. */
    display: "+91 98985 20977",
    /** Used in `tel:` links and structured data. */
    tel: `+${phoneDigits}`,
  },
  whatsapp: {
    /** Digits only, including country code, as wa.me expects. */
    number: phoneDigits,
  },
} as const;
