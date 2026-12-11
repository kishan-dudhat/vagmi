import type { Metadata } from "next";
import { PageHeader } from "@/components/common/PageHeader";
import { CatalogSection } from "@/components/products/CatalogSection";
import { ContactBand } from "@/components/common/ContactBand";
import { getNewArrivals } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo";
import { whatsappMessages } from "@/lib/whatsapp";

export const metadata: Metadata = buildMetadata({
  title: "New Arrivals in Imitation Jewellery",
  description:
    "See the latest necklaces, earrings, bangles and bridal sets at Vagmi Fashions. New designs arrive every week. Message us for photos and prices.",
  path: "/new-arrivals/",
});

export default function NewArrivalsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Just in"
        title="New arrivals"
        description="New designs arrive every week. Here are the latest additions."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "New Arrivals" }]}
        path="/new-arrivals/"
      />
      <section className="section" aria-label="New arrivals">
        <div className="container">
          <CatalogSection heading="Latest designs" products={getNewArrivals()} facetKeys={["category", "finish", "occasion"]} showNewTag />
        </div>
      </section>
      <ContactBand
        title="Want first look at new designs?"
        text="Message us on WhatsApp and we will share the latest photos and videos."
        message={whatsappMessages.general}
      />
    </>
  );
}
