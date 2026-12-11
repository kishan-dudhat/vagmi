import Link from "next/link";
import { Media } from "@/components/common/Media";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/catalog";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
  /** Shows the "New" tag. Only pass true where the product is genuinely a new arrival. */
  showNewTag?: boolean;
  /** Marks the first image as high priority when the card is above the fold. */
  priority?: boolean;
}

export function ProductCard({ product, showNewTag = false, priority = false }: ProductCardProps) {
  const [first, second] = product.images;
  const sizes = "(min-width: 1440px) 312px, (min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw";

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Media image={first} ratio="4 / 5" sizes={sizes} priority={priority} className={styles.primary} />
        {second && <Media image={second} ratio="4 / 5" sizes={sizes} className={styles.secondary} />}
        {showNewTag && product.isNew && <span className={styles.badge}>New</span>}
      </div>
      <div className={styles.body}>
        <p className={styles.meta}>
          {product.finish} · {product.type}
        </p>
        <h3 className={styles.name}>
          <Link href={`/products/${product.slug}/`} className={styles.link}>
            {product.name}
          </Link>
        </h3>
        <p className={styles.price}>{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}
