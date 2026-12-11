import { Icon } from "@/components/common/Icon";
import { ProductGallery } from "@/components/products/ProductGallery";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { SampleNotice } from "@/components/products/SampleNotice";
import { getCategory } from "@/data/categories";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/catalog";
import { whatsappMessages } from "@/lib/whatsapp";
import styles from "./ProductDetail.module.css";

export function ProductDetail({ product }: { product: Product }) {
  const category = getCategory(product.categorySlug);
  const details = [
    { label: "Category", value: category?.name ?? "" },
    { label: "Design", value: product.type },
    { label: "Finish", value: product.finish },
    { label: "Suited for", value: product.occasions.join(", ") },
  ];

  return (
    <div className={styles.layout}>
      <div className={styles.gallery} data-enter="left">
        <ProductGallery product={product} />
      </div>

      <div className={styles.info} data-enter data-delay="2">
        <p className="eyebrow">{category?.name}</p>
        <h1 className={styles.title}>{product.name}</h1>
        <p className={styles.price}>{formatPrice(product.price)}</p>
        <p className={styles.description}>{product.description}</p>

        <dl className={styles.details}>
          {details.map((detail) => (
            <div key={detail.label} className={styles.detailRow}>
              <dt>{detail.label}</dt>
              <dd>{detail.value}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.cta}>
          <WhatsAppButton message={whatsappMessages.product(product.name, product.slug)}>Enquire on WhatsApp</WhatsAppButton>
          <p className={styles.ctaNote}>Message us for photos, videos and the price. We usually reply within a few hours.</p>
        </div>

        <ul className={styles.assurances}>
          <li>
            <Icon name="check" size={16} /> Delivery across India
          </li>
          <li>
            <Icon name="check" size={16} /> Real photos and videos on request
          </li>
        </ul>

        <SampleNotice product={product} />
      </div>
    </div>
  );
}
