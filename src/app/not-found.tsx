import type { Metadata } from "next";
import { ButtonLink } from "@/components/common/Button";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className={`container ${styles.wrap}`} data-enter>
      <p className="eyebrow eyebrowCentered">Error 404</p>
      <h1>This page could not be found</h1>
      <p className={styles.text}>The link may be old or mistyped. Try our collection instead.</p>
      <div className={styles.actions}>
        <ButtonLink href="/shop/">Explore the collection</ButtonLink>
        <ButtonLink href="/" variant="secondary">
          Back to home
        </ButtonLink>
      </div>
    </section>
  );
}
