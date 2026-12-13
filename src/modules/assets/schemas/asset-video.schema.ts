import z from "zod";

export const assetVideoSchema = z
  .file()
  .refine((file) => file.type.startsWith("video/"), {
    error: "O arquivo deve ser um vídeo.",
  })
  .optional();
