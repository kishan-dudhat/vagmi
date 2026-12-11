"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/common/Icon";
import styles from "./FloatingActions.module.css";

/** How far down the page someone has to scroll before the button appears (px). */
const SHOW_AFTER = 400;

/** Small round button fixed to the bottom-right. Appears after a little scrolling; smooth-scrolls to the top. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setVisible(window.scrollY > SHOW_AFTER);
    };
    // at most one check per frame while scrolling
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    // the button fades out on arrival, so hand keyboard focus to the page instead of losing it
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      className={`${styles.fab} ${styles.top}`}
      data-visible={visible}
      aria-label="Back to top"
      onClick={scrollToTop}
    >
      <Icon name="arrowUp" size={20} />
    </button>
  );
}
