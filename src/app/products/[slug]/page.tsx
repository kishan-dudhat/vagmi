import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductDetail } from "@/components/products/ProductDetail";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getCategory } from "@/data/categories";
import { products } from "@/data/products";
import { getProductBySlug, getRelatedProducts } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo";
import styles from "./page.module.css";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return buildMetadata({
    title: product.name,
    description: `${product.shortDescription} Message Vagmi Fashions for photos, videos and the price.`,
    path: `/products/${product.slug}/`,
    // Sample listings are not real products yet, so they stay out of search results.
    noindex: product.isSample,
  });
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategory(product.categorySlug);
  const path = `/products/${product.slug}/`;
  const breadcrumb = [
    { label: "Home", href: "/" },
    { label: "Collections", href: "/collections/" },
    ...(category ? [{ label: category.name, href: `/collections/${category.slug}/` }] : []),
    { label: product.name },
  ];

  return (
    <>
      <section className={styles.top}>
        <div className="container">
          <Breadcrumb items={breadcrumb} path={path} />
          <div className={styles.detail}>
            <ProductDetail product={product} />
          </div>
        </div>
      </section>

      <section className="section sectionAlt" aria-labelledby="related-title">
        <div className="container">
          <SectionHeading id="related-title" eyebrow="Keep exploring" title="You may also like" />
          <ProductGrid products={getRelatedProducts(product, 4)} reveal />
        </div>
      </section>
    </>
  );
}
