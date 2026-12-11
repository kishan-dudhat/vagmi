"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/common/Icon";
import { Media } from "@/components/common/Media";
import type { NavItem } from "@/data/navigation";
import styles from "./DesktopNav.module.css";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/shop/") return pathname.startsWith("/shop/") || pathname.startsWith("/products/");
  return pathname.startsWith(href);
}

export function DesktopNav({ items, label }: { items: readonly NavItem[]; label: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className={styles.nav}>
      <ul className={styles.list}>
        {items.map((item) =>
          item.children ? (
            <DropdownItem key={item.href} item={item} active={isActive(pathname, item.href)} />
          ) : (
            <li key={item.href}>
              <Link href={item.href} className={styles.link} aria-current={isActive(pathname, item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}

/** A menu item with a panel of picture cards, such as the Collections menu. */
function DropdownItem({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  // The panel's photos are only added to the page once someone shows interest in the menu.
  const [armed, setArmed] = useState(false);
  const itemRef = useRef<HTMLLIElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!itemRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // the menu links are about to be hidden, so keep keyboard focus on the toggle
      if (itemRef.current?.contains(document.activeElement)) toggleRef.current?.focus();
      setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <li
      ref={itemRef}
      className={styles.hasMenu}
      data-open={open}
      onMouseEnter={() => {
        setOpen(true);
        setArmed(true);
      }}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setArmed(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Link href={item.href} className={styles.link} aria-current={active ? "page" : undefined}>
        {item.label}
      </Link>
      <button
        ref={toggleRef}
        type="button"
        className={styles.chevron}
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${item.label} categories`}
        onClick={() => {
          setArmed(true);
          setOpen((value) => !value);
        }}
      >
        <Icon name="chevronDown" size={14} />
      </button>
      <ul id={menuId} className={styles.menu}>
        {item.children?.map((child) => (
          <li key={child.href}>
            <Link href={child.href} className={styles.card} onClick={() => setOpen(false)}>
              <span className={styles.cardPhoto}>
                {armed && child.image && <Media image={child.image} ratio="4 / 5" sizes="150px" focus="50% 30%" />}
              </span>
              <span className={styles.cardName}>{child.label}</span>
            </Link>
          </li>
        ))}
        <li className={styles.menuFooter}>
          <Link href={item.href} className={styles.menuAll} onClick={() => setOpen(false)}>
            View all collections
            <Icon name="arrowRight" size={16} />
          </Link>
        </li>
      </ul>
    </li>
  );
}
