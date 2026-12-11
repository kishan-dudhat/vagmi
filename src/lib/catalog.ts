import { categories, getCategory } from "@/data/categories";
import { products, type Product } from "@/data/products";

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "name-asc", label: "Name: A to Z" },
  { value: "name-desc", label: "Name: Z to A" },
] as const;

export type SortKey = (typeof sortOptions)[number]["value"];
export type FacetKey = "category" | "type" | "finish" | "occasion";

export const facetLabels: Record<FacetKey, string> = {
  category: "Category",
  type: "Design",
  finish: "Finish",
  occasion: "Occasion",
};

export interface CatalogFilters {
  q: string;
  sort: SortKey;
  category: string[];
  type: string[];
  finish: string[];
  occasion: string[];
}

export const DEFAULT_FILTERS: CatalogFilters = {
  q: "",
  sort: "featured",
  category: [],
  type: [],
  finish: [],
  occasion: [],
};

const MAX_QUERY_LENGTH = 80;
const MAX_VALUES_PER_FACET = 12;
const FACET_KEYS: readonly FacetKey[] = ["category", "type", "finish", "occasion"];

export function getAllProducts(): readonly Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((product) => product.categorySlug === categorySlug);
}

export function getNewArrivals(limit?: number): Product[] {
  const items = products.filter((product) => product.isNew);
  return limit ? items.slice(0, limit) : items;
}

/**
 * A varied selection for the home page carousel: featured designs first within each category,
 * then taken one category at a time so neighbouring cards are never all the same kind of piece.
 */
export function getShowcaseProducts(limit: number): Product[] {
  const byCategory = new Map<string, Product[]>();
  for (const product of [...products].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured))) {
    byCategory.set(product.categorySlug, [...(byCategory.get(product.categorySlug) ?? []), product]);
  }
  const queues = [...byCategory.values()];
  const picked: Product[] = [];
  while (picked.length < limit && queues.some((queue) => queue.length > 0)) {
    for (const queue of queues) {
      const next = queue.shift();
      if (next && picked.length < limit) picked.push(next);
    }
  }
  return picked;
}

/** Same-category designs first, then the rest of the catalog, never the product itself. */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const others = products.filter((candidate) => candidate.slug !== product.slug);
  const sameCategory = others.filter((candidate) => candidate.categorySlug === product.categorySlug);
  const rest = others.filter((candidate) => candidate.categorySlug !== product.categorySlug);
  return [...sameCategory, ...rest].slice(0, limit);
}

/* ---------- URL <-> filters ---------- */

function cleanList(value: string | null): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((part) => part.trim().slice(0, 40))
    .filter(Boolean)
    .slice(0, MAX_VALUES_PER_FACET);
}

/** Reads filters from a query string. Unknown or malformed values are ignored, never trusted. */
export function parseFilters(search: string): CatalogFilters {
  const params = new URLSearchParams(search);
  const sortParam = params.get("sort");
  const sort = sortOptions.find((option) => option.value === sortParam)?.value ?? DEFAULT_FILTERS.sort;
  return {
    q: (params.get("q") ?? "").trim().slice(0, MAX_QUERY_LENGTH),
    sort,
    category: cleanList(params.get("category")),
    type: cleanList(params.get("type")),
    finish: cleanList(params.get("finish")),
    occasion: cleanList(params.get("occasion")),
  };
}

export function serializeFilters(filters: CatalogFilters): string {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.sort !== DEFAULT_FILTERS.sort) params.set("sort", filters.sort);
  for (const key of FACET_KEYS) {
    if (filters[key].length) params.set(key, filters[key].join(","));
  }
  return params.toString();
}

export function countActiveFilters(filters: CatalogFilters): number {
  return FACET_KEYS.reduce((total, key) => total + filters[key].length, 0) + (filters.q ? 1 : 0);
}

/* ---------- Search ---------- */

function toTokens(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    // Light singularising so "jhumkas" finds "jhumka" and "earring" finds "earrings".
    .map((token) => (token.length > 3 && token.endsWith("s") ? token.slice(0, -1) : token));
}

function searchableText(product: Product): string {
  const category = getCategory(product.categorySlug)?.name ?? "";
  return [product.name, product.type, product.finish, category, ...product.occasions].join(" ");
}

function matchesQuery(product: Product, query: string): boolean {
  const queryTokens = toTokens(query);
  if (queryTokens.length === 0) return true;
  const haystack = toTokens(searchableText(product)).join(" ");
  return queryTokens.every((token) => haystack.includes(token));
}

export function searchProducts(query: string, limit = 6): Product[] {
  return products.filter((product) => matchesQuery(product, query)).slice(0, limit);
}

/* ---------- Filtering and sorting ---------- */

function matchesFacet(selected: readonly string[], ...values: string[]): boolean {
  return selected.length === 0 || values.some((value) => selected.includes(value));
}

export function applyFilters(list: readonly Product[], filters: CatalogFilters): Product[] {
  const filtered = list.filter(
    (product) =>
      matchesQuery(product, filters.q) &&
      matchesFacet(filters.category, product.categorySlug) &&
      matchesFacet(filters.type, product.type) &&
      matchesFacet(filters.finish, product.finish) &&
      matchesFacet(filters.occasion, ...product.occasions),
  );

  switch (filters.sort) {
    case "name-asc":
      return filtered.sort((a, b) => a.name.localeCompare(b.name));
    case "name-desc":
      return filtered.sort((a, b) => b.name.localeCompare(a.name));
    default:
      // Featured first; Array.prototype.sort is stable so catalog order is kept otherwise.
      return filtered.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
  }
}

/* ---------- Facets ---------- */

export interface FacetOption {
  value: string;
  label: string;
  count: number;
}

/** Builds filter options (with counts) only from values that actually exist in `list`. */
export function getFacets(list: readonly Product[], keys: readonly FacetKey[]): Partial<Record<FacetKey, FacetOption[]>> {
  const result: Partial<Record<FacetKey, FacetOption[]>> = {};
  for (const key of keys) {
    const counts = new Map<string, number>();
    for (const product of list) {
      const values =
        key === "category"
          ? [product.categorySlug]
          : key === "type"
            ? [product.type]
            : key === "finish"
              ? [product.finish]
              : [...product.occasions];
      for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
    }
    result[key] = [...counts.entries()]
      .map(([value, count]) => ({
        value,
        count,
        label: key === "category" ? (getCategory(value)?.name ?? value) : value,
      }))
      .sort((a, b) =>
        key === "category"
          ? categories.findIndex((c) => c.slug === a.value) - categories.findIndex((c) => c.slug === b.value)
          : a.label.localeCompare(b.label),
      );
  }
  return result;
}

export function formatPrice(price: number | null): string {
  if (price === null) return "Price on request";
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);
}
