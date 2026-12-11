import type { Metadata } from "next";
import { ContactBand } from "@/components/common/ContactBand";
import { Media } from "@/components/common/Media";
import { PageHeader } from "@/components/common/PageHeader";
import { WhyChoose } from "@/components/home/WhyChoose";
import { brandStory } from "@/data/brand";
import { photos } from "@/data/images";
import { buildMetadata } from "@/lib/seo";
import styles from "./page.module.css";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "Vagmi Fashions chooses every imitation jewellery design itself and shares real photos and videos before you order. Read our story.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title="About Vagmi Fashions"
        description="Beautiful jewellery, without the guesswork."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        path="/about/"
      />

      <section className="section" aria-label="Our story">
        <div className={`container ${styles.story}`}>
          <div className={styles.media} data-reveal="left">
            <Media image={photos["green-sari-temple-necklace"]} ratio="4 / 5" focus="50% 30%" sizes="(min-width: 900px) 40vw, 90vw" />
          </div>
          <div className={styles.copy} data-reveal="right" data-delay="2">
            <blockquote className={styles.quote}>{brandStory.quote}</blockquote>
            {brandStory.paragraphs.map((paragraph) => (
              <p key={paragraph} className={styles.text}>
                {paragraph}
              </p>
            ))}
            <p className={styles.text}>
              Necklaces, jhumkas, bangles and bridal sets: every piece is chosen for its finish, comfort and shine, and we are happy to help you match it to your outfit and occasion.
            </p>
          </div>
        </div>
      </section>

      <WhyChoose tone="cream" />
      <ContactBand />
    </>
  );
}
