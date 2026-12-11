import type { ImageAsset } from "@/data/images";
import styles from "./Media.module.css";

interface MediaProps {
  image: ImageAsset;
  /** CSS aspect-ratio of the frame, e.g. "4 / 5". Omit to let a parent stylesheet size the frame. */
  ratio?: string;
  /** `sizes` attribute describing how wide the image renders. */
  sizes?: string;
  /** Marks the image as the page's LCP candidate: loaded eagerly with high priority. */
  priority?: boolean;
  /** CSS object-position, to keep the subject in frame when the photo is cropped. */
  focus?: string;
  /** Scroll-reveal style for the frame, see styles/motion.css. */
  reveal?: "unveil";
  className?: string;
}

const srcSet = (image: ImageAsset, extension: "avif" | "webp") =>
  image.widths.map((width) => `${image.base}-${width}.${extension} ${width}w`).join(", ");

/** A responsive photo: AVIF and WebP at several widths, with reserved space so nothing jumps. */
export function Media({ image, ratio, sizes = "100vw", priority = false, focus, reveal, className }: MediaProps) {
  const largest = Math.max(...image.widths);
  return (
    <div
      className={[styles.media, className].filter(Boolean).join(" ")}
      style={ratio ? { aspectRatio: ratio } : undefined}
      data-reveal={reveal}
    >
      <picture>
        <source type="image/avif" srcSet={srcSet(image, "avif")} sizes={sizes} />
        <source type="image/webp" srcSet={srcSet(image, "webp")} sizes={sizes} />
        <img
          src={`${image.base}-${largest}.webp`}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className={styles.image}
          style={focus ? { objectPosition: focus } : undefined}
        />
      </picture>
    </div>
  );
}
