import { Suspense } from "react";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductListing } from "@/components/products/ProductListing";
import type { Product } from "@/data/products";
import type { FacetKey } from "@/lib/catalog";
import styles from "./ProductListing.module.css";

interface CatalogSectionProps {
  /** Screen-reader heading between the page h1 and the product card h3s. */
  heading: string;
  products: readonly Product[];
  facetKeys: readonly FacetKey[];
  showNewTag?: boolean;
}

/**
 * Filterable product listing.
 *
 * The interactive listing reads the URL query string, which a statically exported page can
 * only do in the browser. Until it loads, the fallback below is what ships in the HTML:
 * the complete product grid in the same layout, so crawlers see every product link and
 * nothing jumps when the filters appear.
 */
export function CatalogSection({ heading, products, facetKeys, showNewTag }: CatalogSectionProps) {
  return (
    <>
      <h2 className="sr-only">{heading}</h2>
      <Suspense
        fallback={
          <div className={styles.layout}>
            <div className={styles.sidebar} aria-hidden="true" />
            <div className={styles.results}>
              <div className={styles.toolbar}>
                <p className={styles.count}>
                  {products.length} {products.length === 1 ? "design" : "designs"}
                </p>
              </div>
              <ProductGrid products={products} dense showNewTag={showNewTag} />
            </div>
          </div>
        }
      >
        <ProductListing products={products} facetKeys={facetKeys} showNewTag={showNewTag} />
      </Suspense>
    </>
  );
}
