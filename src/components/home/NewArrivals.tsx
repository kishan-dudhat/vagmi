import { ButtonLink } from "@/components/common/Button";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getNewArrivals } from "@/lib/catalog";

export function NewArrivals() {
  const products = getNewArrivals(4);
  if (products.length === 0) return null;

  return (
    <section className="section sectionAlt" aria-labelledby="new-arrivals-title">
      <div className="container">
        <SectionHeading
          id="new-arrivals-title"
          eyebrow="Just in"
          title="New arrivals"
          description="New designs arrive every week. Here are the latest."
        />
        <ProductGrid products={products} showNewTag reveal />
        <div className="sectionCta">
          <ButtonLink href="/new-arrivals/" variant="secondary">
            View all new arrivals
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
