import Link from "next/link";
import {
  buildCollectionHref,
  sortOptions,
  subcategoriesByCategory,
  type SortKey,
} from "@/lib/collections";
import type { Category, Subcategory } from "@/types/product";

type CollectionFiltersProps = {
  category: Category | null;
  type: Subcategory | null;
  sort: SortKey;
  count: number;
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
      className={`border-b py-1 text-sm transition-colors ${
        active
          ? "border-ink text-ink"
          : "border-transparent text-muted hover:text-ink"
      }`}
    >
      {children}
    </Link>
  );
}

export function CollectionFilters({
  category,
  type,
  sort,
  count,
}: CollectionFiltersProps) {
  const subcategories = category ? subcategoriesByCategory[category] : [];

  return (
    <div className="mt-8 md:mt-10">
      <div className="flex flex-col gap-3 border-y border-line py-3 md:flex-row md:items-center md:justify-between md:gap-5 md:py-4">
        <nav aria-label="Category">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {categoryItems.map((item) => (
              <li key={item.label} className="hidden text-xs uppercase tracking-widest text-muted md:block">
                <FilterLink
                  href={buildCollectionHref({
                    category: item.value,
                    type: null,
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

        <nav aria-label="Sort">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li className="text-xs uppercase tracking-widest text-muted">
              Sort
            </li>
            {sortOptions.map((option) => (
              <li key={option.value}>
                <FilterLink
                  href={buildCollectionHref({
                    category,
                    type,
                    sort: option.value,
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

      {subcategories.length > 0 && (
        <nav aria-label="Type" className="border-b border-line py-4">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li className="text-xs uppercase tracking-widest text-muted">
              Type
            </li>
            <li>
              <FilterLink
                href={buildCollectionHref({ category, type: null, sort })}
                active={type === null}
              >
                All
              </FilterLink>
            </li>
            {subcategories.map((sub) => (
              <li key={sub}  className="capitalize">
                <FilterLink 
                  href={buildCollectionHref({ category, type: sub, sort })}
                  active={type === sub}
                >
                  {sub}
                </FilterLink>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <p role="status" className="mt-6 text-sm text-muted">
        {count} {count === 1 ? "piece" : "pieces"}
      </p>
    </div>
  );
}