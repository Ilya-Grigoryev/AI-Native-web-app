import { z } from "zod";

import {
  apiResponseSchema,
  cardItemSchema,
  pokemonDetailSchema
} from "./schemas";
import type { CardItem } from "./types";

const POKEAPI_BASE = "https://pokeapi.co/api/v2";
const LIST_LIMIT = 20;
const FALLBACK_SPRITE =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png";

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

async function fetchPokemonList() {
  const res = await fetch(`${POKEAPI_BASE}/pokemon?limit=${LIST_LIMIT}`);
  if (!res.ok) throw new Error(`PokeAPI list failed (${res.status})`);
  return apiResponseSchema.parse(await res.json());
}

async function fetchPokemonDetail(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`PokeAPI detail failed (${res.status})`);
  return pokemonDetailSchema.parse(await res.json());
}

export async function fetchPokemonCards(): Promise<CardItem[]> {
  const { results } = await fetchPokemonList();

  const details = await Promise.all(
    results.map((entry) => fetchPokemonDetail(entry.url))
  );

  const cards = details.map((detail) => {
    const types = detail.types
      .map((t) => capitalize(t.type.name))
      .join(" / ");

    return {
      id: String(detail.id),
      title: capitalize(detail.name),
      imageUrl: detail.sprites.front_default ?? FALLBACK_SPRITE,
      description: `${types} type Pokémon.`,
      url: `${POKEAPI_BASE}/pokemon/${detail.id}/`
    };
  });

  return z.array(cardItemSchema).parse(cards);
}
