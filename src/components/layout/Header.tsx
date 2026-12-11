"use client";

import Link from "next/link";
import { Icon } from "@/components/common/Icon";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { SearchDialog } from "@/components/layout/SearchDialog";
import { useUi } from "@/components/layout/UiProvider";
import { mainNav } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { whatsappMessages, whatsappUrl } from "@/lib/whatsapp";
import styles from "./Header.module.css";

/**
 * Desktop: logo on the left, menu centred, search and WhatsApp on the right.
 * Mobile: menu button on the left, logo centred, search and WhatsApp on the right.
 */
export function Header() {
  const { open } = useUi();

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <button
          type="button"
          className={`${styles.iconButton} ${styles.menuButton}`}
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => open("menu")}
        >
          <Icon name="menu" size={22} />
        </button>

        <Link href="/" className={styles.logo} aria-label={`${siteConfig.name}, home`}>
          <img
            src="/branding/vagmi-fashions-logo-compact-240.webp"
            srcSet="/branding/vagmi-fashions-logo-compact-160.webp 160w, /branding/vagmi-fashions-logo-compact-240.webp 240w, /branding/vagmi-fashions-logo-compact-320.webp 320w"
            sizes="(min-width: 1100px) 94px, 70px"
            width={320}
            height={191}
            alt=""
            decoding="async"
          />
        </Link>

        <div className={styles.nav}>
          <DesktopNav items={mainNav} label="Primary" />
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.iconButton}
            aria-label="Search"
            aria-haspopup="dialog"
            onClick={() => open("search")}
          >
            <Icon name="search" size={21} />
          </button>
          <a
            href={whatsappUrl(whatsappMessages.general)}
            className={styles.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={19} />
            <span className={styles.whatsappText}>Enquire</span>
            <span className="sr-only">on WhatsApp (opens in a new tab)</span>
          </a>
        </div>
      </div>
      <MobileNavigation />
      <SearchDialog />
    </header>
  );
}
