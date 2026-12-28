import { z } from "zod";
import { movieInputsSchema } from "@/modules/media-movie/schemas";

export const mediaInputSchema = z.discriminatedUnion("structure", [
  movieInputsSchema,
]);
