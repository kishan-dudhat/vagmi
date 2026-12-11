import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteConfig.url).toString();
}

const ogImage = {
  url: "/og/vagmi-fashions-og.jpg",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} — ${siteConfig.tagline}`,
};

interface PageMetadataInput {
  title: string;
  description: string;
  /** Path with leading and trailing slash, e.g. "/shop/". */
  path: string;
  /** Use the title as written instead of appending the brand name. */
  absoluteTitle?: boolean;
  noindex?: boolean;
}

export function buildMetadata({ title, description, path, absoluteTitle, noindex }: PageMetadataInput): Metadata {
  const shareTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      url: path,
      title: shareTitle,
      description,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [ogImage.url] },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

/* ---------- Structured data (JSON-LD) ---------- */
// Only facts confirmed on the live site are included: no ratings, prices,
// availability, street address or opening hours.

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl("/branding/vagmi-fashions-logo.webp"),
    email: siteConfig.email,
    telephone: siteConfig.phone.tel,
    sameAs: [siteConfig.instagram.url],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${absoluteUrl("/shop/")}?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export interface BreadcrumbItem {
  label: string;
  /** Omit on the current page. */
  href?: string;
}

export function breadcrumbJsonLd(items: readonly BreadcrumbItem[], currentPath: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href ?? currentPath),
    })),
  };
}
