import { ButtonLink } from "@/components/common/Button";
import { Media } from "@/components/common/Media";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { heroPoints } from "@/data/brand";
import { photos } from "@/data/images";
import { siteConfig } from "@/data/site";
import { whatsappMessages } from "@/lib/whatsapp";
import styles from "./HeroSection.module.css";

export function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className="eyebrow" data-enter>
            {siteConfig.tagline}
          </p>
          <h1 id="hero-title" className={styles.title} data-enter data-delay="1">
            Ornaments, <em>chosen piece</em> by piece.
          </h1>
          <p className={styles.lead} data-enter data-delay="2">
            Necklaces, jhumkas, bangles and bridal sets, selected for finish, comfort and shine. Browse with us and we will help you match the right ornament to your outfit.
          </p>
          <div className={styles.actions} data-enter data-delay="3">
            <ButtonLink href="/shop/">Explore collection</ButtonLink>
            <WhatsAppButton variant="secondary" message={whatsappMessages.general}>
              Chat on WhatsApp
            </WhatsAppButton>
          </div>
        </div>

        <div className={styles.art}>
          <div className={styles.arch} data-enter="rise" data-delay="1">
            <Media
              image={photos["hero-kundan-bridal-portrait"]}
              priority
              focus="50% 25%"
              sizes="(min-width: 1024px) 40vw, 90vw"
              className={styles.archImage}
            />
          </div>
          <div className={styles.inset} data-enter="pop" data-delay="5">
            <Media
              image={photos["festive-pink-sari-gold-jewellery"]}
              focus="50% 25%"
              sizes="(min-width: 1024px) 14vw, 30vw"
              className={styles.insetImage}
            />
          </div>
        </div>
      </div>

      <ul className={`container ${styles.points}`} data-enter="fade" data-delay="6">
        {heroPoints.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </section>
  );
}
