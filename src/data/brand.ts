/** Brand copy. Every statement here appears on the current live site; nothing is invented. */

export const announcements = [
  "New designs arrive every week",
  "Real photos and videos on request",
  "Delivery across India",
] as const;

export const heroPoints = [
  "New designs every week",
  "Delivery across India",
  "Photos and videos on request",
] as const;

export const brandStory = {
  quote: "Every ornament we sell is one we would happily wear ourselves.",
  paragraphs: [
    "Vagmi Fashions started with a simple idea: make it easy to buy beautiful jewellery without guessing about quality.",
    "We choose each design ourselves and share real photos and videos before you order.",
  ],
} as const;

export const brandPromises = [
  {
    icon: "gem",
    title: "Chosen piece by piece",
    text: "We select every design ourselves, looking closely at finish, comfort and shine.",
  },
  {
    icon: "camera",
    title: "Real photos and videos",
    text: "See a piece before you order. Ask us on WhatsApp and we will share photos and videos.",
  },
  {
    icon: "chat",
    title: "Help with styling",
    text: "Tell us your outfit and the occasion and we will help you match the right ornament.",
  },
  {
    icon: "truck",
    title: "Delivery across India",
    text: "We deliver across India. Message us with your location to plan your order.",
  },
] as const;
