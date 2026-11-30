import z from "zod";

export const includeMediaImageSchema = z.object({
  mediaId: z.string().min(1, "O campo ID da Mídia é obrigatório."),
  imageNumber: z.number(),
});
