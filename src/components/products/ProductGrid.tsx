import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/data/products";
import styles from "./ProductGrid.module.css";

interface ProductGridProps {
  products: readonly Product[];
  /** Caps the grid at three columns on wide screens (used beside the filter sidebar). */
  dense?: boolean;
  showNewTag?: boolean;
  /** Number of leading cards treated as above the fold. */
  priorityCount?: number;
  /** Cards fade in as they scroll into view. Leave off for lists that React replaces after load (filters). */
  reveal?: boolean;
}

export function ProductGrid({ products, dense = false, showNewTag = false, priorityCount = 0, reveal = false }: ProductGridProps) {
  return (
    <ul className={`${styles.grid} ${dense ? styles.dense : ""}`} data-stagger={reveal || undefined}>
      {products.map((product, index) => (
        <li key={product.slug} data-reveal={reveal ? "" : undefined}>
          <ProductCard product={product} showNewTag={showNewTag} priority={index < priorityCount} />
        </li>
      ))}
    </ul>
  );
}
