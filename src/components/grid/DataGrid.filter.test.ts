import { describe, expect, it } from "vitest";
import { filterItemsByTitle } from "./DataGrid";
import type { CardItem } from "@/lib/types";

const items: CardItem[] = [
  {
    id: "1",
    title: "Bulbasaur",
    imageUrl: "https://example.com/1.png",
    description: "Desc",
    url: "https://example.com/1"
  },
  {
    id: "2",
    title: "Pikachu",
    imageUrl: "https://example.com/2.png",
    description: "Desc",
    url: "https://example.com/2"
  }
];

describe("filterItemsByTitle", () => {
  it("returns the full list when the query has fewer than 3 characters", () => {
    expect(filterItemsByTitle(items, "")).toEqual(items);
    expect(filterItemsByTitle(items, "pi")).toEqual(items);
    expect(filterItemsByTitle(items, "  pi  ")).toEqual(items);
  });

  it("filters by title when query length is 3 or more", () => {
    expect(filterItemsByTitle(items, "pik")).toEqual([items[1]]);
    expect(filterItemsByTitle(items, "BUL")).toEqual([items[0]]);
  });
});
