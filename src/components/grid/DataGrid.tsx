"use client";

import { useMemo, useState } from "react";
import { SearchInput } from "@/components/ui/SearchInput";
import { useDebounce } from "@/hooks/useDebounce";
import type { CardItem } from "@/lib/types";
import { Card } from "./Card";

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
          <Card key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
