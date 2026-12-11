"use client";

import { useState } from "react";
import { Media } from "@/components/common/Media";
import type { Product } from "@/data/products";
import styles from "./ProductGallery.module.css";

/** Large photo with a thumbnail strip. */
export function ProductGallery({ product }: { product: Product }) {
  const { images } = product;
  const [selected, setSelected] = useState(0);
  const active = images[Math.min(selected, images.length - 1)];
  if (!active) return null;

  return (
    <div className={styles.gallery}>
      <Media image={active} ratio="4 / 5" sizes="(min-width: 1024px) 50vw, 100vw" priority />
      {images.length > 1 && (
        <ul className={styles.thumbs}>
          {images.map((image, index) => (
            <li key={image.base}>
              <button
                type="button"
                className={styles.thumb}
                aria-label={`Show photo ${index + 1} of ${images.length}`}
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
              >
                <Media image={image} ratio="1 / 1" sizes="96px" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
