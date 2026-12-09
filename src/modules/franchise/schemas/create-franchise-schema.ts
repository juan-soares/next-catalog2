import { z } from "zod";

export const createFranchiseSchema = z.object({
  title: z.string().trim().min(1, "O título é obrigatório."),
  parentFranchiseId: z
    .string()
    .trim()
    .regex(/^[a-f\d]{24}$/i, "ID inválido.")
    .or(z.literal(""))
    .transform((value) => value || null),
  banner: z
    .file({
      error: "A imagem é obrigatória.",
    })
    .mime(
      ["image/png", "image/jpeg", "image/webp", "image/gif", "image/svg+xml"],
      "O arquivo deve ser uma imagem.",
    )
    .min(1, "A imagem não pode estar vazia.")
    .max(5 * 1024 * 1024, "A imagem deve ter no máximo 5 MB."),
  logo: z
    .file({
      error: "A imagem é obrigatória.",
    })
    .mime("image/png", "A imagem deve estar no formato PNG.")
    .min(1, "A imagem não pode estar vazia.")
    .max(5 * 1024 * 1024, "A imagem deve ter no máximo 5 MB."),
});
