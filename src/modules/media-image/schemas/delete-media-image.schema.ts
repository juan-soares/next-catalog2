import z from "zod";

export const deleteMediaImageSchema = z.object({
  id: z.string().min(1, "O campo ID da Imagem é obrigatório."),
  mediaId: z.string().min(1, "O campo ID da Mídia é obrigatório."),
});
