import { z } from "zod";
import { createMovieSchema } from "@/modules/media-structure-movie/schemas";

export const createMediaSchema = z
  .object({
    title: z.string().trim().min(1, "O título é obrigatório"),
    translatedTitle: z
      .string()
      .trim()
      .transform((value) => (value === "" ? null : value)),
    releaseDate: z.string().min(1, "A data é obrigatória."),
    synopsis: z.string().trim().min(1, "A sinópse é obrigatória."),
    cover: z.file().mime(["image/jpeg"], "A capa deve ser uma imagem JPEG."),
  })
  .and(z.discriminatedUnion("structure", [createMovieSchema]));
