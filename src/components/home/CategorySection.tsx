import Link from "next/link";
import { Icon } from "@/components/common/Icon";
import { Media } from "@/components/common/Media";
import { SectionHeading } from "@/components/common/SectionHeading";
import { categories } from "@/data/categories";
import styles from "./CategorySection.module.css";

/** Set `heading={false}` where the page already opens with its own title, as on /collections/. */
export function CategorySection({ heading = true }: { heading?: boolean }) {
  return (
    <section
      className="section"
      {...(heading ? { "aria-labelledby": "categories-title" } : { "aria-label": "Shop by category" })}
    >
      <div className="container">
        {heading && (
          <SectionHeading
            id="categories-title"
            eyebrow="Collections"
            title="Shop by category"
            description="From everyday pieces to complete bridal sets, start with what you are looking for."
          />
        )}
        <ul className={styles.grid} data-stagger>
          {categories.map((category) => (
            <li key={category.slug} className={styles.tile} data-reveal="zoom">
              <Media
                image={category.image}
                ratio="3 / 4"
                focus="50% 30%"
                sizes="(min-width: 1024px) 25vw, 50vw"
                className={styles.media}
              />
              <div className={styles.caption}>
                <h3 className={styles.name}>
                  <Link href={`/collections/${category.slug}/`} className={styles.link}>
                    {category.name}
                  </Link>
                </h3>
                <p className={styles.summary}>{category.summary}</p>
                <span className={styles.cta} aria-hidden="true">
                  Explore <Icon name="arrowRight" size={16} />
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
