import { z } from "zod";
import { movieSchema } from "@/modules/media/structures/movie";

export const mediaSchema = z.discriminatedUnion("structure", [movieSchema]);
