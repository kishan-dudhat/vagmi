import { announcements } from "@/data/brand";
import styles from "./AnnouncementBar.module.css";

/** Slim top bar. Messages come only from claims already made on the live site. */
export function AnnouncementBar() {
  return (
    <div className={styles.bar}>
      <ul className={`container ${styles.list}`} aria-label="Announcements">
        {announcements.map((text) => (
          <li key={text} className={styles.item}>
            {text}
          </li>
        ))}
      </ul>
    </div>
  );
}
