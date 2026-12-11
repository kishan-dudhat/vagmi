import { ButtonLink } from "@/components/common/Button";
import { Marquee } from "@/components/common/Marquee";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductCard } from "@/components/products/ProductCard";
import { getShowcaseProducts } from "@/lib/catalog";

/** A continuously gliding selection from across the range. These are editorial picks, not sales rankings. */
export function FeaturedCollection() {
  const products = getShowcaseProducts(12);
  if (products.length === 0) return null;

  return (
    <section className="section sectionAlt" aria-labelledby="featured-title">
      <div className="container">
        <SectionHeading
          id="featured-title"
          eyebrow="Featured"
          title="Hand-picked designs"
          description="A closer look at pieces from across the collection."
        />
      </div>
      <div data-reveal>
        <Marquee label="Featured designs">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </Marquee>
      </div>
      <div className="container sectionCta">
        <ButtonLink href="/shop/" variant="secondary">
          Shop all designs
        </ButtonLink>
      </div>
    </section>
  );
}
