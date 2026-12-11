import Link from "next/link";
import { ButtonLink } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { categories } from "@/data/categories";
import { footerCompanyLinks, footerShopLinks } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { whatsappMessages, whatsappUrl } from "@/lib/whatsapp";
import styles from "./Footer.module.css";

export function Footer() {
  const year = new Date().getFullYear();
  const exploreLinks = [...footerShopLinks, ...footerCompanyLinks];

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`} data-stagger>
        <div className={styles.brand} data-reveal>
          <Link href="/" aria-label={`${siteConfig.name}, home`} className={styles.logo}>
            <img
              src="/branding/vagmi-fashions-logo-dark-400.webp"
              srcSet="/branding/vagmi-fashions-logo-dark-200.webp 200w, /branding/vagmi-fashions-logo-dark-400.webp 400w, /branding/vagmi-fashions-logo-dark-600.webp 600w"
              sizes="200px"
              width={400}
              height={277}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </Link>
          <p className={styles.about}>
            Necklaces, jhumkas, bangles and bridal sets, chosen piece by piece for finish, comfort and shine.
          </p>
          <ButtonLink href="/shop/" variant="outlineLight" size="sm" className={styles.cta}>
            Explore the collection
          </ButtonLink>
        </div>

        <nav aria-label="Explore" className={styles.column} data-reveal>
          <h2 className={styles.heading}>Explore</h2>
          <ul>
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Collections" className={styles.column} data-reveal>
          <h2 className={styles.heading}>Collections</h2>
          <ul>
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={`/collections/${category.slug}/`}>{category.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.column} data-reveal>
          <h2 className={styles.heading}>Get in touch</h2>
          <ul>
            <li>
              <a href={whatsappUrl(whatsappMessages.general)} target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
                <Icon name="whatsapp" size={18} />
                <span>Chat on WhatsApp</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={`tel:${siteConfig.phone.tel}`} className={styles.contactLink}>
                <Icon name="phone" size={18} />
                <span>{siteConfig.phone.display}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className={styles.contactLink}>
                <Icon name="mail" size={18} />
                <span>{siteConfig.email}</span>
              </a>
            </li>
            <li>
              <a href={siteConfig.instagram.url} target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
                <Icon name="instagram" size={18} />
                <span>{siteConfig.instagram.handle}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p className={`container ${styles.bottom}`}>
          <span>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </span>
        </p>
      </div>
    </footer>
  );
}
