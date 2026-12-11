import { ButtonLink } from "@/components/common/Button";
import { Media } from "@/components/common/Media";
import { brandStory } from "@/data/brand";
import { photos } from "@/data/images";
import styles from "./BrandStory.module.css";

export function BrandStory() {
  return (
    <section className="section sectionAlt" aria-labelledby="story-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.media} data-reveal="left">
          <Media
            image={photos["brand-story-mehendi-hands-bangles"]}
            focus="40% 50%"
            sizes="(min-width: 900px) 40vw, 90vw"
            className={styles.photo}
          />
        </div>
        <div className={styles.copy} data-reveal="right" data-delay="2">
          <p className="eyebrow">Our story</p>
          <h2 id="story-title" className="sr-only">
            About Vagmi Fashions
          </h2>
          <blockquote className={styles.quote}>{brandStory.quote}</blockquote>
          {brandStory.paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.text}>
              {paragraph}
            </p>
          ))}
          <ButtonLink href="/about/" variant="secondary">
            Read our story
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
