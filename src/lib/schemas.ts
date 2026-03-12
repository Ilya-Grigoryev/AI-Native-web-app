import { z } from "zod";

export const pokemonListItemSchema = z.object({
  name: z.string(),
  url: z.string().url()
});

export const apiResponseSchema = z.object({
  count: z.number().int().nonnegative(),
  results: z.array(pokemonListItemSchema)
});

export const pokemonDetailSchema = z.object({
  id: z.number().int().positive(),
  name: z.string(),
  sprites: z.object({
    front_default: z.string().url().nullable()
  }),
  types: z.array(
    z.object({
      slot: z.number(),
      type: z.object({ name: z.string() })
    })
  )
});

export const cardItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  imageUrl: z.string().url(),
  description: z.string(),
  url: z.string().url()
});
