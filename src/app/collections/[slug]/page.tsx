import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand } from "@/components/common/ContactBand";
import { PageHeader } from "@/components/common/PageHeader";
import { CatalogSection } from "@/components/products/CatalogSection";
import { categories, getCategory } from "@/data/categories";
import { getProductsByCategory } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo";
import { whatsappMessages } from "@/lib/whatsapp";
import styles from "./page.module.css";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return buildMetadata({
    title: category.seoTitle,
    description: category.seoDescription,
    path: `/collections/${category.slug}/`,
  });
}

export default async function CollectionPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const path = `/collections/${category.slug}/`;
  const otherCategories = categories.filter((other) => other.slug !== category.slug);

  return (
    <>
      <PageHeader
        eyebrow="Collection"
        title={category.name}
        description={category.intro[0]}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Collections", href: "/collections/" },
          { label: category.name },
        ]}
        path={path}
      />
      <section className="section" aria-label={`${category.name} designs`}>
        <div className="container">
          <CatalogSection
            heading={`${category.name} designs`}
            products={getProductsByCategory(category.slug)}
            facetKeys={["type", "finish", "occasion"]}
          />
          <nav className={styles.more} aria-label="Other collections">
            <p className="eyebrow">More collections</p>
            <ul className={styles.moreList}>
              {otherCategories.map((other) => (
                <li key={other.slug}>
                  <Link href={`/collections/${other.slug}/`}>{other.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      <ContactBand
        title={`Not sure which ${category.name.toLowerCase()} to pick?`}
        text={category.intro[1]}
        message={whatsappMessages.category(category.name)}
      />
    </>
  );
}
