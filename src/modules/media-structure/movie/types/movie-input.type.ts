import z from "zod";
import type { createMovieSchema } from "@/modules/media-structure/movie/schemas";

export type MovieInput = z.infer<typeof createMovieSchema>;
