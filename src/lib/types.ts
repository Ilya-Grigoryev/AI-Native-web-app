import { z } from "zod";

import { apiResponseSchema } from "./schemas";

export interface CardItem {
  id: string;
  title: string;
  imageUrl: string;
  description: string;
  url: string;
}

export type ApiResponse = z.infer<typeof apiResponseSchema>;
