import Link from "next/link";
import { JsonLd } from "@/components/common/JsonLd";
import { breadcrumbJsonLd, type BreadcrumbItem } from "@/lib/seo";
import styles from "./Breadcrumb.module.css";

interface BreadcrumbProps {
  items: readonly BreadcrumbItem[];
  /** Path of the current page, used as the last item's URL in structured data. */
  path: string;
}

export function Breadcrumb({ items, path }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={styles.nav}>
      <ol className={styles.list}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className={styles.item}>
              {isLast || !item.href ? (
                <span aria-current="page">{item.label}</span>
              ) : (
                <Link href={item.href}>{item.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
      <JsonLd data={breadcrumbJsonLd(items, path)} />
    </nav>
  );
}
