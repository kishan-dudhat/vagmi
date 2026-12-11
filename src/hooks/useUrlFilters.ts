"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import { parseFilters, serializeFilters, type CatalogFilters } from "@/lib/catalog";

/**
 * Catalog filters stored in the URL query string, so filtered views can be shared and
 * the back button works. Must be used under a <Suspense> boundary (static export rule).
 */
export function useUrlFilters() {
  const searchParams = useSearchParams();
  const search = searchParams.toString();
  const filters = useMemo(() => parseFilters(search), [search]);

  const update = useCallback((patch: Partial<CatalogFilters>) => {
    const next = { ...parseFilters(window.location.search), ...patch };
    const query = serializeFilters(next);
    // Next.js integrates native history calls, so useSearchParams updates automatically.
    window.history.replaceState(null, "", `${window.location.pathname}${query ? `?${query}` : ""}`);
  }, []);

  return { filters, update };
}
