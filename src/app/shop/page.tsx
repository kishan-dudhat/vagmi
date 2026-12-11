import type { Metadata } from "next";
import { ContactBand } from "@/components/common/ContactBand";
import { PageHeader } from "@/components/common/PageHeader";
import { CatalogSection } from "@/components/products/CatalogSection";
import { getAllProducts } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo";
import { whatsappMessages } from "@/lib/whatsapp";

export const metadata: Metadata = buildMetadata({
  title: "Shop Imitation Jewellery",
  description:
    "Browse necklaces, earrings, bangles and bridal sets from Vagmi Fashions. Filter by finish and occasion, then message us for photos and prices.",
  path: "/shop/",
});

export default function ShopPage() {
  return (
    <>
      <PageHeader
        title="Shop all designs"
        description="Necklaces, jhumkas and earrings, bangles and bridal sets. Filter by finish or occasion, then message us for photos, videos and prices."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Shop" }]}
        path="/shop/"
      />
      <section className="section" aria-label="Products">
        <div className="container">
          <CatalogSection heading="All designs" products={getAllProducts()} facetKeys={["category", "type", "finish", "occasion"]} />
        </div>
      </section>
      <ContactBand
        title="Can’t find what you are looking for?"
        text="New designs arrive every week. Tell us what you have in mind and we will help you find it."
        message={whatsappMessages.notFound}
      />
    </>
  );
}
