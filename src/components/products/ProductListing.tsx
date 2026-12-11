"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/common/Button";
import { Dialog } from "@/components/common/Dialog";
import { Icon } from "@/components/common/Icon";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { FilterPanel } from "@/components/products/FilterPanel";
import { ProductGrid } from "@/components/products/ProductGrid";
import { useUrlFilters } from "@/hooks/useUrlFilters";
import type { Product } from "@/data/products";
import {
  DEFAULT_FILTERS,
  applyFilters,
  countActiveFilters,
  facetLabels,
  getFacets,
  sortOptions,
  type FacetKey,
  type SortKey,
} from "@/lib/catalog";
import { whatsappMessages } from "@/lib/whatsapp";
import styles from "./ProductListing.module.css";

interface ProductListingProps {
  products: readonly Product[];
  /** Which filter groups to offer. Category pages omit "category". */
  facetKeys: readonly FacetKey[];
  showNewTag?: boolean;
}

export function ProductListing({ products, facetKeys, showNewTag = false }: ProductListingProps) {
  const { filters, update } = useUrlFilters();
  const [sheetOpen, setSheetOpen] = useState(false);

  const facets = useMemo(() => getFacets(products, facetKeys), [products, facetKeys]);
  const visible = useMemo(() => applyFilters(products, filters), [products, filters]);
  const activeCount = countActiveFilters(filters);

  const toggle = (key: FacetKey, value: string) => {
    const current = filters[key];
    update({ [key]: current.includes(value) ? current.filter((item) => item !== value) : [...current, value] });
  };
  const clearAll = () => update({ ...DEFAULT_FILTERS, sort: filters.sort });

  const labelFor = (key: FacetKey, value: string) => facets[key]?.find((option) => option.value === value)?.label ?? value;
  const chips = [
    ...(filters.q ? [{ id: "q", text: `Search: ${filters.q}`, remove: () => update({ q: "" }) }] : []),
    ...facetKeys.flatMap((key) =>
      filters[key].map((value) => ({
        id: `${key}-${value}`,
        text: `${facetLabels[key]}: ${labelFor(key, value)}`,
        remove: () => toggle(key, value),
      })),
    ),
  ];

  const hasFacets = Object.values(facets).some((options) => (options?.length ?? 0) > 1);

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar} aria-label="Filters">
        {hasFacets && <FilterPanel facets={facets} filters={filters} onToggle={toggle} idPrefix="side" />}
      </aside>

      <div className={styles.results}>
        <div className={styles.toolbar}>
          <p className={styles.count} role="status">
            {visible.length} {visible.length === 1 ? "design" : "designs"}
          </p>
          <div className={styles.controls}>
            {hasFacets && (
              <button type="button" className={styles.filterButton} onClick={() => setSheetOpen(true)} aria-haspopup="dialog">
                <Icon name="sliders" size={18} />
                <span>Filters{activeCount > 0 ? ` (${activeCount})` : ""}</span>
              </button>
            )}
            <label className={styles.sort}>
              <span className={styles.sortLabel}>Sort by</span>
              {/* the visible "Sort by" text is hidden on phones, so name the control directly */}
              <select aria-label="Sort by" value={filters.sort} onChange={(event) => update({ sort: event.target.value as SortKey })}>
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {chips.length > 0 && (
          <ul className={styles.chips} aria-label="Active filters">
            {chips.map((chip) => (
              <li key={chip.id}>
                <button type="button" className={styles.chip} onClick={chip.remove} aria-label={`Remove filter ${chip.text}`}>
                  <span>{chip.text}</span>
                  <Icon name="close" size={14} />
                </button>
              </li>
            ))}
            <li>
              <button type="button" className={styles.clear} onClick={clearAll}>
                Clear all
              </button>
            </li>
          </ul>
        )}

        {visible.length > 0 ? (
          <ProductGrid products={visible} dense showNewTag={showNewTag} />
        ) : (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>No designs match your filters</p>
            <p>Try removing a filter, or tell us what you are looking for and we will help.</p>
            <div className={styles.emptyActions}>
              <Button variant="secondary" onClick={clearAll}>
                Clear filters
              </Button>
              <WhatsAppButton message={whatsappMessages.notFound} />
            </div>
          </div>
        )}
      </div>

      <Dialog open={sheetOpen} onClose={() => setSheetOpen(false)} label="Filters" variant="drawerLeft">
        <div className={styles.sheetTop}>
          <p className={styles.sheetTitle}>Filters</p>
          <button type="button" className={styles.sheetClose} aria-label="Close filters" onClick={() => setSheetOpen(false)}>
            <Icon name="close" size={22} />
          </button>
        </div>
        <div className={styles.sheetBody}>
          <FilterPanel facets={facets} filters={filters} onToggle={toggle} idPrefix="sheet" />
        </div>
        <div className={styles.sheetFooter}>
          {activeCount > 0 && (
            <Button variant="secondary" onClick={clearAll}>
              Clear all
            </Button>
          )}
          <Button onClick={() => setSheetOpen(false)}>
            Show {visible.length} {visible.length === 1 ? "design" : "designs"}
          </Button>
        </div>
      </Dialog>
    </div>
  );
}
