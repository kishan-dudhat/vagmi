import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  /** Heading level. Use "h1" only on the page's main title. */
  as?: "h1" | "h2" | "h3";
  id?: string;
}

/** The centred title block that opens every section: small label, heading, one line of context. */
export function SectionHeading({ eyebrow, title, description, as: Tag = "h2", id }: SectionHeadingProps) {
  return (
    <div className={styles.wrap} data-reveal>
      {eyebrow && <p className="eyebrow eyebrowCentered">{eyebrow}</p>}
      <Tag id={id} className={styles.title}>
        {title}
      </Tag>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
