import type { Product } from "@/data/products";
import styles from "./SampleNotice.module.css";

/** Shown while a product is a sample listing (see `isSample` in src/data/products.ts). */
export function SampleNotice({ product }: { product: Product }) {
  if (!product.isSample) return null;
  return (
    <aside className={styles.notice} aria-label="About the photography">
      <p>Photography is shown for style reference. Message us for photos and videos of the exact design.</p>
    </aside>
  );
}
