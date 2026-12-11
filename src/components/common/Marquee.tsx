import { Children, type CSSProperties, type ReactNode } from "react";
import styles from "./Marquee.module.css";

interface MarqueeProps {
  /** Accessible name, e.g. "Featured designs". */
  label: string;
  /** Seconds each card takes to cross, which sets the speed. Lower is faster. */
  secondsPerCard?: number;
  children: ReactNode;
}

/**
 * A carousel that glides sideways on its own and loops without a visible join.
 *
 * It is pure CSS, so it stays smooth on the compositor with no scripting. The cards are listed twice;
 * the second copy is hidden from assistive technology and cannot be focused. It pauses while the
 * pointer is over it or keyboard focus is inside it, and visitors who prefer reduced motion get a
 * plain swipeable row instead.
 */
export function Marquee({ label, secondsPerCard = 3.4, children }: MarqueeProps) {
  const cards = Children.toArray(children);
  const style = { "--count": cards.length, "--seconds-per-card": `${secondsPerCard}s` } as CSSProperties;

  return (
    <div className={styles.marquee} role="region" aria-roledescription="carousel" aria-label={label} style={style}>
      <ul className={styles.track}>
        {cards.map((card, index) => (
          <li key={`a-${index}`} className={styles.card}>
            {card}
          </li>
        ))}
        {cards.map((card, index) => (
          <li key={`b-${index}`} className={`${styles.card} ${styles.copy}`} aria-hidden="true" inert>
            {card}
          </li>
        ))}
      </ul>
    </div>
  );
}
