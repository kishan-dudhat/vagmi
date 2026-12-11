"use client";

import { facetLabels, type CatalogFilters, type FacetKey, type FacetOption } from "@/lib/catalog";
import styles from "./FilterPanel.module.css";

interface FilterPanelProps {
  facets: Partial<Record<FacetKey, FacetOption[]>>;
  filters: CatalogFilters;
  onToggle: (key: FacetKey, value: string) => void;
  /** Keeps checkbox ids unique when the panel is rendered twice (sidebar and mobile sheet). */
  idPrefix: string;
}

export function FilterPanel({ facets, filters, onToggle, idPrefix }: FilterPanelProps) {
  const keys = (Object.keys(facets) as FacetKey[]).filter((key) => (facets[key]?.length ?? 0) > 1);

  return (
    <div className={styles.panel}>
      {keys.map((key) => (
        <fieldset key={key} className={styles.group}>
          <legend className={styles.legend}>{facetLabels[key]}</legend>
          <ul>
            {facets[key]?.map((option) => {
              const id = `${idPrefix}-${key}-${option.value}`.replace(/\s+/g, "-");
              return (
                <li key={option.value}>
                  <label htmlFor={id} className={styles.option}>
                    <input
                      id={id}
                      type="checkbox"
                      className={styles.checkbox}
                      checked={filters[key].includes(option.value)}
                      onChange={() => onToggle(key, option.value)}
                    />
                    <span className={styles.label}>{option.label}</span>
                    <span className={styles.count} aria-label={`${option.count} ${option.count === 1 ? "design" : "designs"}`}>
                      {option.count}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      ))}
    </div>
  );
}
