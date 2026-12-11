"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";
import { Dialog } from "@/components/common/Dialog";
import { Icon } from "@/components/common/Icon";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { useUi } from "@/components/layout/UiProvider";
import { mainNav, type NavItem } from "@/data/navigation";
import { whatsappMessages } from "@/lib/whatsapp";
import styles from "./MobileNavigation.module.css";

export function MobileNavigation() {
  const { panel, close } = useUi();
  const pathname = usePathname();
  const closeMenu = () => close("menu");
  const current = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <Dialog open={panel === "menu"} onClose={closeMenu} label="Menu" variant="drawerLeft">
      <div className={styles.top}>
        <p className={styles.title}>Menu</p>
        <button type="button" className={styles.close} aria-label="Close menu" onClick={closeMenu}>
          <Icon name="close" size={22} />
        </button>
      </div>

      <nav aria-label="Mobile" className={styles.nav}>
        <ul>
          {mainNav.map((item) => (
            <li key={item.href}>
              {item.children ? (
                <Dropdown item={item} pathname={pathname} onNavigate={closeMenu} />
              ) : (
                <Link
                  href={item.href}
                  className={styles.link}
                  aria-current={current(item.href) ? "page" : undefined}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.footer}>
        <WhatsAppButton message={whatsappMessages.general} onClick={closeMenu} />
      </div>
    </Dialog>
  );
}

/** A menu row that folds its sub-links away, such as Collections. Opens by default inside its own section. */
function Dropdown({ item, pathname, onNavigate }: { item: NavItem; pathname: string; onNavigate: () => void }) {
  const inSection = pathname.startsWith(item.href);
  const [open, setOpen] = useState(inSection);
  const panelId = useId();

  return (
    <>
      <button
        type="button"
        className={`${styles.link} ${styles.trigger}`}
        aria-expanded={open}
        aria-controls={panelId}
        data-current={inSection || undefined}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{item.label}</span>
        <Icon name="chevronDown" size={18} className={styles.chevron} />
      </button>
      {/* inert while folded away, so its links are skipped by keyboard and screen readers */}
      <div id={panelId} className={styles.panel} data-open={open} inert={!open}>
        <ul className={styles.sub}>
          <li>
            <Link href={item.href} className={styles.allLink} aria-current={pathname === item.href ? "page" : undefined} onClick={onNavigate}>
              All {item.label.toLowerCase()}
              <Icon name="arrowRight" size={15} />
            </Link>
          </li>
          {item.children?.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                className={styles.subLink}
                aria-current={pathname === child.href ? "page" : undefined}
                onClick={onNavigate}
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
