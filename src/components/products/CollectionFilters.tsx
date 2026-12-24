import Link from "next/link";
import {
  buildCollectionHref,
  sortOptions,
  subcategoriesByCategory,
  toneOptions,
  type SortKey,
  type ToneKey,
} from "@/lib/collections";
import type { Category, Subcategory } from "@/types/product";

type CollectionFiltersProps = {
  category: Category | null;
  type: Subcategory | null;
  sort: SortKey;
  tone?: ToneKey;
  count: number;
  basePath?: string;
  hideCategoryNav?: boolean;
  availableTones?: ToneKey[];
};

const categoryItems: { label: string; value: Category | null }[] = [
  { label: "All", value: null },
  { label: "Jewellery", value: "jewellery" },
  { label: "Watches", value: "watches" },
];

type FilterLinkProps = {
  href: string;
  active: boolean;
  children: React.ReactNode;
};

function FilterLink({ href, active, children }: FilterLinkProps) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={`inline-flex items-center gap-2 border-b py-1.5 text-sm transition-colors ${
        active
          ? "border-ink font-medium text-ink"
          : "border-transparent text-muted hover:text-ink"
      }`}
    >
      {children}
    </Link>
  );
}

function TonePip({ tone }: { tone: ToneKey }) {
  if (tone === "gold") {
    return (
      <span
        aria-hidden="true"
        className="inline-block h-2.5 w-2.5 rounded-full border border-[#8c703c]/60 bg-[#c6a36a]"
      />
    );
  }
  if (tone === "silver") {
    return (
      <span
        aria-hidden="true"
        className="inline-block h-2.5 w-2.5 rounded-full border border-[#8e929b]/60 bg-[#d5d7dc]"
      />
    );
  }
  return null;
}

export function CollectionFilters({
  category,
  type,
  sort,
  tone = "all",
  count,
  basePath,
  hideCategoryNav = false,
  availableTones,
}: CollectionFiltersProps) {
  const subcategories = category ? subcategoriesByCategory[category] : [];
  const visibleToneOptions = availableTones
    ? toneOptions.filter(
        (option) =>
          option.value === "all" || availableTones.includes(option.value),
      )
    : toneOptions;

  return (
    <div className="mt-3 md:mt-4">
      <div className="flex flex-col gap-4 border-y border-line py-4 lg:flex-row lg:items-center lg:justify-between">
        {!hideCategoryNav ? (
          <nav aria-label="Category">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <li className="text-xs uppercase tracking-[0.18em] text-muted">
                Collection
              </li>
              {categoryItems.map((item) => (
                <li key={item.label}>
                  <FilterLink
                    href={buildCollectionHref({
                      category: item.value,
                      type: null,
                      tone: "all",
                      sort,
                    })}
                    active={item.value === category}
                  >
                    {item.label}
                  </FilterLink>
                </li>
              ))}
            </ul>
          </nav>
        ) : (
          <nav aria-label="Metal tone">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <li className="text-xs uppercase tracking-[0.18em] text-muted">
                Finish
              </li>
              {visibleToneOptions.map((option) => (
                <li key={option.value}>
                  <FilterLink
                    href={buildCollectionHref({
                      category,
                      type,
                      tone: option.value,
                      sort,
                      basePath,
                    })}
                    active={option.value === tone}
                  >
                    <TonePip tone={option.value} />
                    <span>{option.label}</span>
                  </FilterLink>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <nav aria-label="Sort">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li className="text-xs uppercase tracking-[0.18em] text-muted">
              Sort
            </li>
            {sortOptions.map((option) => (
              <li key={option.value}>
                <FilterLink
                  href={buildCollectionHref({
                    category,
                    type,
                    tone,
                    sort: option.value,
                    basePath,
                  })}
                  active={option.value === sort}
                >
                  {option.label}
                </FilterLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {(subcategories.length > 0 || !hideCategoryNav) && (
        <div className="flex flex-col gap-3 border-b border-line py-3.5 md:flex-row md:items-center md:justify-between">
          {subcategories.length > 0 ? (
            <nav aria-label="Type">
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <li className="text-xs uppercase tracking-[0.18em] text-muted">
                  Type
                </li>
                <li>
                  <FilterLink
                    href={buildCollectionHref({
                      category,
                      type: null,
                      tone,
                      sort,
                      basePath,
                    })}
                    active={type === null}
                  >
                    {category === "jewellery" ? "All jewellery" : "All"}
                  </FilterLink>
                </li>
                {subcategories.map((sub) => (
                  <li key={sub} className="capitalize">
                    <FilterLink
                      href={buildCollectionHref({
                        category,
                        type: sub,
                        tone,
                        sort,
                        basePath,
                      })}
                      active={type === sub}
                    >
                      {sub}
                    </FilterLink>
                  </li>
                ))}
              </ul>
            </nav>
          ) : (
            <div />
          )}

          {!hideCategoryNav && (
            <nav aria-label="Metal tone">
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <li className="text-xs uppercase tracking-[0.18em] text-muted">
                  Finish
                </li>
                {visibleToneOptions.map((option) => (
                  <li key={option.value}>
                    <FilterLink
                      href={buildCollectionHref({
                        category,
                        type,
                        tone: option.value,
                        sort,
                        basePath,
                      })}
                      active={option.value === tone}
                    >
                      <TonePip tone={option.value} />
                      <span>{option.label}</span>
                    </FilterLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p role="status" className="text-sm text-muted">
          Showing {count} {count === 1 ? "piece" : "pieces"}
        </p>
        {(type !== null || tone !== "all" || sort !== "featured") && (
          <Link
            href={basePath ?? (category ? `/collections/${category}` : "/collections")}
            scroll={false}
            className="text-[13px] uppercase tracking-[0.14em] text-muted underline underline-offset-4 transition-colors hover:text-ink"
          >
            Clear filters
          </Link>
        )}
      </div>
    </div>
  );
}
