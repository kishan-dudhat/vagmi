import { ButtonLink } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { siteConfig } from "@/data/site";
import { whatsappMessages } from "@/lib/whatsapp";
import styles from "./ContactBand.module.css";

interface ContactBandProps {
  title?: string;
  text?: string;
  /** Pre-filled WhatsApp message. Defaults to the special-occasion enquiry. */
  message?: string;
}

/** Closing call-to-action: WhatsApp first, Instagram second. */
export function ContactBand({
  title = "Need jewellery for a wedding or festival?",
  text = "Tell us your outfit and the occasion on WhatsApp. We usually reply within a few hours.",
  message = whatsappMessages.occasion,
}: ContactBandProps) {
  return (
    <section className={styles.band} aria-labelledby="contact-band-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy} data-reveal>
          <h2 id="contact-band-title" className={styles.title}>
            {title}
          </h2>
          <p className={styles.text}>{text}</p>
        </div>
        <div className={styles.actions} data-reveal data-delay="2">
          <WhatsAppButton variant="light" message={message}>
            Tell us on WhatsApp
          </WhatsAppButton>
          <ButtonLink href={siteConfig.instagram.url} variant="outlineLight" icon={<Icon name="instagram" size={18} />}>
            Follow on Instagram
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
