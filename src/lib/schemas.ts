import { z } from "zod";

export const pokemonListItemSchema = z.object({
  name: z.string(),
  url: z.string().url()
});

export const apiResponseSchema = z.object({
  count: z.number().int().nonnegative(),
  results: z.array(pokemonListItemSchema)
});

export type ApiResponseSchema = z.infer<typeof apiResponseSchema>;
