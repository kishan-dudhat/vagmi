"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Dialog.module.css";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  /** Accessible name announced by screen readers. */
  label: string;
  variant?: "drawerRight" | "drawerLeft" | "sheetTop";
  children: ReactNode;
}

/**
 * Modal built on the native <dialog> element, which provides focus trapping, Escape to
 * close, an inert background and focus restoration without any extra JavaScript.
 */
export function Dialog({ open, onClose, label, variant = "drawerRight", children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={`${styles.dialog} ${styles[variant]}`}
      aria-label={label}
      onClose={onClose}
      // The dialog fills the viewport, so a click on the dialog itself is a click outside the panel.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={styles.panel}>{children}</div>
    </dialog>
  );
}
