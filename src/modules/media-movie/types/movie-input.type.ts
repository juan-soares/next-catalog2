import z from "zod";
import { movieInputsSchema } from "@/modules/media-movie/schemas";

export type MovieInput = z.infer<typeof movieInputsSchema>;
