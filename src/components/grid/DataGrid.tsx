"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { SearchInput } from "@/components/ui/SearchInput";
import { useDebounce } from "@/hooks/useDebounce";
import type { CardItem } from "@/lib/types";

const MIN_SEARCH_LENGTH = 3;

interface DataGridProps {
  items: CardItem[];
}

export function filterItemsByTitle(items: CardItem[], rawQuery: string): CardItem[] {
  const normalizedQuery = rawQuery.trim().toLowerCase();

  if (normalizedQuery.length < MIN_SEARCH_LENGTH) {
    return items;
  }

  return items.filter((item) =>
    item.title.toLowerCase().includes(normalizedQuery)
  );
}

export function DataGrid({ items }: DataGridProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Phase 4: only filter when query length is >= 3 characters.
  const filteredItems = useMemo(
    () => filterItemsByTitle(items, debouncedSearchTerm),
    [items, debouncedSearchTerm]
  );

  return (
    <section className="space-y-6">
      <SearchInput value={searchTerm} onChange={setSearchTerm} />

      <p className="text-sm text-slate-600">
        Search starts after {MIN_SEARCH_LENGTH} characters.
      </p>

      <div
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        data-testid="data-grid"
      >
        {filteredItems.map((item) => (
          <a
            key={item.id}
            href={item.url}
            className="block rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
          >
            <div className="mb-3 h-36 overflow-hidden rounded-md bg-slate-100">
              <Image
                src={item.imageUrl}
                alt={item.title}
                width={180}
                height={144}
                unoptimized
                className="h-full w-full object-cover"
              />
            </div>
            <h2 className="text-base font-semibold text-slate-900">{item.title}</h2>
            <p className="mt-2 line-clamp-2 text-sm text-slate-600">
              {item.description}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
