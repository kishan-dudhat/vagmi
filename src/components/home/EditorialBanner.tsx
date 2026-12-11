import { ButtonLink } from "@/components/common/Button";
import { Media } from "@/components/common/Media";
import { photos } from "@/data/images";
import styles from "./EditorialBanner.module.css";

export function EditorialBanner() {
  return (
    <section className={styles.banner} aria-labelledby="editorial-title">
      <Media
        image={photos["editorial-polki-bridal-portrait"]}
        focus="50% 22%"
        sizes="(min-width: 960px) 50vw, 100vw"
        reveal="unveil"
        className={styles.media}
      />
      <div className={styles.copy} data-reveal="right" data-delay="2">
        <p className={`eyebrow ${styles.eyebrow}`}>The Vagmi way</p>
        <h2 id="editorial-title" className={styles.title}>
          Chosen piece by piece, for <em>finish, comfort</em> and shine.
        </h2>
        <p className={styles.text}>
          Every design is picked by us before it reaches you. Tell us the outfit and the occasion, and we will help you find the ornament that completes it.
        </p>
        <div className={styles.actions}>
          <ButtonLink href="/collections/bridal-sets/" variant="light">
            Explore bridal sets
          </ButtonLink>
          <ButtonLink href="/collections/necklaces/" variant="outlineLight">
            Shop necklaces
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
