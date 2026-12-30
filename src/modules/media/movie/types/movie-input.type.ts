import z from "zod";
import { createMovieSchema } from "@/modules/media/movie/schemas";

export type MovieInput = z.infer<typeof createMovieSchema>;
