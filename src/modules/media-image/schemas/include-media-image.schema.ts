import z from "zod";

export const includeMediaImageSchema = z.object({
  mediaId: z.string().min(1, "O campo ID da Mídia é obrigatório."),

  imageNumber: z.coerce.number(),

  file: z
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
});
