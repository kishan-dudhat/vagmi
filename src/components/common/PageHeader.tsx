import { Breadcrumb } from "@/components/common/Breadcrumb";
import type { BreadcrumbItem } from "@/lib/seo";
import styles from "./PageHeader.module.css";

interface PageHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
  breadcrumb: readonly BreadcrumbItem[];
  /** Path of this page, e.g. "/shop/". */
  path: string;
}

/** Centred title block for inner pages: breadcrumb, the page's single h1, and an intro line. */
export function PageHeader({ title, description, eyebrow, breadcrumb, path }: PageHeaderProps) {
  return (
    <header className={styles.header}>
      <div className="container">
        <div data-enter="fade">
          <Breadcrumb items={breadcrumb} path={path} />
        </div>
        <div className={styles.text} data-enter data-delay="1">
          {eyebrow && <p className="eyebrow eyebrowCentered">{eyebrow}</p>}
          <h1>{title}</h1>
          {description && <p className={styles.description}>{description}</p>}
        </div>
      </div>
    </header>
  );
}
