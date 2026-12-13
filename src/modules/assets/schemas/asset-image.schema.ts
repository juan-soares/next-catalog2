import z from "zod";

export const assetImageSchema = z
  .file()
  .min(1, "A imagem é obrigatória.")
  .refine((file) => file.type.startsWith("image/"), {
    error: "O arquivo deve ser uma imagem.",
  });
