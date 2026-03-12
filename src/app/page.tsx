import { DataGrid } from "@/components/grid/DataGrid";
import type { CardItem } from "@/lib/types";

const demoItems: CardItem[] = [
  {
    id: "1",
    title: "Bulbasaur",
    imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    description: "Seed Pokemon with grass and poison abilities.",
    url: "https://pokeapi.co/api/v2/pokemon/1/"
  },
  {
    id: "4",
    title: "Charmander",
    imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png",
    description: "Fire-type starter known for its flame tail.",
    url: "https://pokeapi.co/api/v2/pokemon/4/"
  },
  {
    id: "7",
    title: "Squirtle",
    imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png",
    description: "Water-type starter with a protective shell.",
    url: "https://pokeapi.co/api/v2/pokemon/7/"
  },
  {
    id: "25",
    title: "Pikachu",
    imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    description: "Electric mouse Pokemon with iconic thunder attacks.",
    url: "https://pokeapi.co/api/v2/pokemon/25/"
  },
  {
    id: "39",
    title: "Jigglypuff",
    imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/39.png",
    description: "Singing fairy Pokemon that can make foes sleepy.",
    url: "https://pokeapi.co/api/v2/pokemon/39/"
  },
  {
    id: "133",
    title: "Eevee",
    imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/133.png",
    description: "Adaptable normal-type Pokemon with many evolutions.",
    url: "https://pokeapi.co/api/v2/pokemon/133/"
  }
];

export default function HomePage() {
  return <DataGrid items={demoItems} />;
}
