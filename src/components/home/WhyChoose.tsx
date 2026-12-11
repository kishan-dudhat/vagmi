import { IconBadge } from "@/components/common/IconBadge";
import { SectionHeading } from "@/components/common/SectionHeading";
import { brandPromises } from "@/data/brand";
import styles from "./WhyChoose.module.css";

interface WhyChooseProps {
  /** Background of the section; the cards take the opposite tone so they always stand out. */
  tone?: "ivory" | "cream";
}

export function WhyChoose({ tone = "ivory" }: WhyChooseProps) {
  return (
    <section className={`section ${tone === "cream" ? "sectionAlt" : ""}`} aria-labelledby="why-title" data-tone={tone}>
      <div className="container">
        <SectionHeading
          id="why-title"
          eyebrow="Why Vagmi Fashions"
          title="Shop with confidence"
          description="Buying jewellery should not mean guessing. Here is how we make it easier."
        />
        <ol className={styles.grid} data-stagger>
          {brandPromises.map((promise, index) => (
            // the list item only handles the scroll reveal; the card inside handles hover
            <li key={promise.title} data-reveal>
              <div className={styles.item}>
                <IconBadge name={promise.icon} className={styles.icon} />
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.title}>{promise.title}</h3>
                <p className={styles.text}>{promise.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
