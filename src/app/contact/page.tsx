import type { Metadata } from "next";
import type { IconName } from "@/components/common/Icon";
import { IconBadge } from "@/components/common/IconBadge";
import { Media } from "@/components/common/Media";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { photos } from "@/data/images";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { whatsappMessages, whatsappUrl } from "@/lib/whatsapp";
import styles from "./page.module.css";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Message or call Vagmi Fashions on 98985 20977 for photos, videos and prices, or email us. We usually reply within a few hours.",
  path: "/contact/",
});

interface ContactMethod {
  icon: IconName;
  title: string;
  value: string;
  href: string;
  external: boolean;
}

const methods: readonly ContactMethod[] = [
  {
    icon: "whatsapp",
    title: "WhatsApp",
    value: "The quickest way to shop",
    href: whatsappUrl(whatsappMessages.general),
    external: true,
  },
  { icon: "phone", title: "Call us", value: siteConfig.phone.display, href: `tel:${siteConfig.phone.tel}`, external: false },
  { icon: "mail", title: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}`, external: false },
  { icon: "instagram", title: "Instagram", value: siteConfig.instagram.handle, href: siteConfig.instagram.url, external: true },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact us"
        description="The quickest way to shop is a WhatsApp message. We usually reply within a few hours."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        path="/contact/"
      />

      <section className="section" aria-labelledby="reach-title">
        <div className="container">
          <SectionHeading
            id="reach-title"
            eyebrow="Get in touch"
            title="Reach us your way"
            description="WhatsApp is the quickest. You can also call, email or message us on Instagram."
          />

          <ul className={styles.methods} data-stagger>
            {methods.map((method) => (
              <li key={method.title} data-reveal>
                <a
                  href={method.href}
                  className={styles.method}
                  {...(method.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <IconBadge name={method.icon} size={22} />
                  <span className={styles.methodTitle}>{method.title}</span>
                  <span className={styles.methodValue}>{method.value}</span>
                  {method.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>

          {/* photo and form are the same height; phones show the form only */}
          <div className={styles.split}>
            <div className={styles.photoWrap} data-reveal="left">
              <Media
                image={photos["everyday-jhumka-white-kurta"]}
                focus="50% 22%"
                sizes="(min-width: 900px) 40vw, 1px"
                className={styles.photo}
              />
              <p className={styles.caption}>We deliver across India. Photos, videos and prices are always available on request.</p>
            </div>

            <div className={styles.formCard} data-reveal="right" data-delay="2">
              <h2 className={styles.formTitle}>Tell us what you need</h2>
              <p className={styles.intro}>Answer a few quick questions and we will open WhatsApp with your message ready.</p>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
