import { z } from "zod";
import { MEDIA_CATEGORIES_CODE_LIST } from "@/modules/[old]/media-category/consts";

export const createMediaSchema = z.object({
  categoryCode: z.enum(MEDIA_CATEGORIES_CODE_LIST),

  title: z.string().trim().min(1, "O título é obrigatório."),
  translatedTitle: z.string(),
  synopsis: z.string().min(1, "A sinopse é obrigatória."),
  releaseDate: z
    .string()
    .min(1, "Informe a data de lançamento.")
    .regex(
      /^\d{4}-\d{2}-\d{2}$/,
      "Data inválida. Utilize o formato YYYY-MM-DD.",
    )
    .refine((value) => {
      const [year, month, day] = value.split("-").map(Number);

      const date = new Date(Date.UTC(year, month - 1, day));

      return (
        date.getUTCFullYear() === year &&
        date.getUTCMonth() === month - 1 &&
        date.getUTCDate() === day
      );
    }, "Informe uma data válida."),

  cover: z
    .instanceof(File, {
      message: "O arquivo é obrigatório.",
    })
    .refine((file) => file.size > 0, "Selecione um arquivo.")
    .refine(
      (file) => ["image/jpeg", "image/png", "image/webp"].includes(file.type),
      "Envie uma imagem PNG, JPEG ou WEBP.",
    )
    .refine(
      (file) => file.size <= 5 * 1024 * 1024,
      "A imagem deve ter no máximo 5MB.",
    ),
  trailer: z
    .instanceof(File, {
      message: "Envie um arquivo de vídeo.",
    })
    .refine((file) => file.size > 0, "Selecione um arquivo.")
    .refine(
      (file) => ["video/mp4", "video/webm"].includes(file.type),
      "Envie um vídeo MP4 ou WEBM.",
    )
    .refine(
      (file) => file.size <= 100 * 1024 * 1024,
      "O vídeo deve ter no máximo 100MB.",
    )
    .nullable()
    .optional(),

  languageIds: z
    .array(
      z
        .string()
        .trim()
        .regex(/^[a-f\d]{24}$/i)
        .min(1),
    )
    .default([]),
  genreIds: z
    .array(
      z
        .string()
        .trim()
        .regex(/^[a-f\d]{24}$/i)
        .min(1),
    )
    .default([]),
  universeIds: z
    .array(
      z
        .string()
        .regex(/^[a-f\d]{24}$/i)
        .trim()
        .min(1),
    )
    .default([]),
  themeIds: z
    .array(
      z
        .string()
        .regex(/^[a-f\d]{24}$/i)
        .trim()
        .min(1),
    )
    .default([]),

  previousId: z.string(),

  franchiseId: z.string(),
});
