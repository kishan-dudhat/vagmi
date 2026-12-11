import type { Metadata } from "next";
import { ContactBand } from "@/components/common/ContactBand";
import { PageHeader } from "@/components/common/PageHeader";
import { CategorySection } from "@/components/home/CategorySection";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Jewellery Collections",
  description:
    "Explore Vagmi Fashions collections: necklaces, earrings, bangles and bridal sets, from everyday designs to festive and wedding jewellery.",
  path: "/collections/",
});

export default function CollectionsPage() {
  return (
    <>
      <PageHeader
        title="Collections"
        description="From everyday pieces to complete bridal sets, start with what you are looking for."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Collections" }]}
        path="/collections/"
      />
      <CategorySection heading={false} />
      <ContactBand />
    </>
  );
}
