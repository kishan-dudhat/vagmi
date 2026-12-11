import { Icon } from "@/components/common/Icon";
import { isWhatsappConfigured, whatsappMessages, whatsappUrl } from "@/lib/whatsapp";
import styles from "./FloatingActions.module.css";

/**
 * Round WhatsApp button fixed to the bottom-left of the screen, with a soft pulsing ring.
 * Renders nothing until a real number is configured, so it can never open a fake link.
 */
export function WhatsAppFab() {
  if (!isWhatsappConfigured()) return null;

  return (
    <a
      href={whatsappUrl(whatsappMessages.general)}
      className={`${styles.fab} ${styles.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
    >
      <Icon name="whatsapp" size={30} />
    </a>
  );
}
