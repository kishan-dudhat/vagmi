import Link from "next/link";
import { Icon } from "@/components/common/Icon";
import { Media } from "@/components/common/Media";
import { SectionHeading } from "@/components/common/SectionHeading";
import { looks } from "@/data/looks";
import styles from "./Lookbook.module.css";

/** Shop by occasion: three styled looks that link to the filtered shop. */
export function Lookbook() {
  return (
    <section className="section" aria-labelledby="lookbook-title">
      <div className="container">
        <SectionHeading
          id="lookbook-title"
          eyebrow="Styled for you"
          title="Jewellery for every occasion"
          description="Weddings, festivals and everyday wear: pick the moment and we will show you what suits it."
        />
        <ul className={styles.grid} data-stagger>
          {looks.map((look) => (
            <li key={look.occasion} className={styles.item} data-reveal>
              <Media
                image={look.image}
                ratio="4 / 5"
                focus={look.focus}
                sizes="(min-width: 960px) 30vw, 90vw"
                className={styles.media}
              />
              <div className={styles.caption}>
                <h3 className={styles.title}>
                  <Link href={`/shop/?occasion=${look.occasion}`} className={styles.link}>
                    {look.title}
                  </Link>
                </h3>
                <p className={styles.text}>{look.text}</p>
                <span className={styles.cta} aria-hidden="true">
                  Shop {look.title.toLowerCase()} <Icon name="arrowRight" size={16} />
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
