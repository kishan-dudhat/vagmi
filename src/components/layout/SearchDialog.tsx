"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Dialog } from "@/components/common/Dialog";
import { Icon } from "@/components/common/Icon";
import { Media } from "@/components/common/Media";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { useUi } from "@/components/layout/UiProvider";
import { categories } from "@/data/categories";
import { searchProducts } from "@/lib/catalog";
import styles from "./SearchDialog.module.css";

const popularSearches = ["Jhumka", "Kundan", "Oxidised", "Bridal"] as const;

export function SearchDialog() {
  const { panel, close } = useUi();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const isOpen = panel === "search";
  const trimmed = query.trim();
  const results = useMemo(() => (trimmed ? searchProducts(trimmed, 5) : []), [trimmed]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const closeSearch = () => {
    close("search");
    setQuery("");
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!trimmed) return;
    router.push(`/shop/?q=${encodeURIComponent(trimmed)}`);
    closeSearch();
  };

  return (
    <Dialog open={isOpen} onClose={closeSearch} label="Search designs" variant="sheetTop">
      <div className={styles.content}>
        <div className={styles.head}>
          <p className={styles.title}>Search the collection</p>
          <button type="button" className={styles.close} aria-label="Close search" onClick={closeSearch}>
            <Icon name="close" size={20} />
          </button>
        </div>

        <form role="search" action="/shop/" method="get" className={styles.field} onSubmit={onSubmit}>
          <label htmlFor="site-search" className="sr-only">
            Search designs
          </label>
          <Icon name="search" size={20} className={styles.fieldIcon} />
          <input
            ref={inputRef}
            id="site-search"
            name="q"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search jhumkas, kundan, bridal sets"
            maxLength={80}
            autoComplete="off"
            enterKeyHint="search"
            className={styles.input}
          />
          <button type="submit" className={styles.submit}>
            Search
          </button>
        </form>

        <div className={styles.body} aria-live="polite">
          {trimmed ? (
            results.length > 0 ? (
              <>
                <ul className={styles.results}>
                  {results.map((product) => (
                    <li key={product.slug}>
                      <Link href={`/products/${product.slug}/`} className={styles.result} onClick={closeSearch}>
                        <Media image={product.images[0]} ratio="1 / 1" sizes="64px" className={styles.thumb} />
                        <span className={styles.resultText}>
                          <span className={styles.resultName}>{product.name}</span>
                          <span className={styles.resultMeta}>
                            {product.finish} · {product.type}
                          </span>
                        </span>
                        <Icon name="arrowRight" size={18} className={styles.resultArrow} />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={`/shop/?q=${encodeURIComponent(trimmed)}`} className={styles.viewAll} onClick={closeSearch}>
                  See all results for “{trimmed}”
                  <Icon name="arrowRight" size={16} />
                </Link>
              </>
            ) : (
              <div className={styles.empty}>
                <p>No designs match “{trimmed}”. Try another word, or ask us directly and we will help you find it.</p>
                <WhatsAppButton size="sm" variant="secondary" message={`Hi Vagmi Fashions, I’m looking for ${trimmed}`}>
                  Ask on WhatsApp
                </WhatsAppButton>
              </div>
            )
          ) : (
            <div className={styles.suggestions}>
              <div className={styles.group}>
                <p className={styles.groupTitle}>Browse by category</p>
                <ul className={styles.chips}>
                  {categories.map((category) => (
                    <li key={category.slug}>
                      <Link href={`/collections/${category.slug}/`} className={styles.chip} onClick={closeSearch}>
                        {category.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.group}>
                <p className={styles.groupTitle}>Popular searches</p>
                <ul className={styles.chips}>
                  {popularSearches.map((term) => (
                    <li key={term}>
                      <Link href={`/shop/?q=${encodeURIComponent(term)}`} className={styles.chip} onClick={closeSearch}>
                        <Icon name="search" size={14} />
                        {term}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </Dialog>
  );
}
