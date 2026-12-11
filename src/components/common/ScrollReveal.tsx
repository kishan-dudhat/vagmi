"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal]";

/**
 * Drives the scroll-reveal animations defined in styles/motion.css.
 *
 * Mount it once. It marks each [data-reveal] element with data-revealed as it scrolls into
 * view, and keeps watching so elements added later (after a page change) are handled too.
 * Elements already on screen at first load are shown straight away, so nothing flashes.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const reveal = (element: Element) => element.setAttribute("data-revealed", "");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target);
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const isOnScreen = (element: Element) => {
      const { top, bottom } = element.getBoundingClientRect();
      return top < window.innerHeight * 0.92 && bottom > 0;
    };

    const watch = (root: ParentNode, animateIfOnScreen: boolean) => {
      const found = root instanceof Element && root.matches(SELECTOR) ? [root] : [];
      found.push(...root.querySelectorAll(SELECTOR));
      for (const element of found) {
        if (element.hasAttribute("data-revealed")) continue;
        if (!isOnScreen(element)) {
          io.observe(element);
        } else if (animateIfOnScreen) {
          // Flush the hidden starting style first so the change below animates.
          void getComputedStyle(element).opacity;
          reveal(element);
        } else {
          reveal(element);
        }
      }
    };

    // First load: show what is already in view, then arm the hidden starting state.
    watch(document, false);
    document.documentElement.dataset.motion = "ready";

    // Later changes, such as moving to another page: animate what appears on screen too.
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof Element) watch(node, true);
        }
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mutations.disconnect();
      delete document.documentElement.dataset.motion;
    };
  }, []);

  return null;
}
