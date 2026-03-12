import { DataGrid } from "@/components/grid/DataGrid";
import { fetchPokemonCards } from "@/lib/api";

export default async function HomePage() {
  const items = await fetchPokemonCards();
  return <DataGrid items={items} />;
}
