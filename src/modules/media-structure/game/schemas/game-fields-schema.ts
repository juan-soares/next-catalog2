import { z } from "zod";
import { baseMediaFieldsSchema } from "@/modules/media/schemas";

export const gameFieldsSchema = baseMediaFieldsSchema
  .extend({
    editionId: z.string().min(1, "A edição é obrigatória."),
    baseEditionId: z.string().transform((value) => value.trim() || null),

    playersMin: z.coerce
      .number()
      .int()
      .min(1, "O número mínimo de jogadores deve ser 1."),
    playersMax: z.coerce
      .number()
      .int()
      .min(1, "O número mínimo de jogadores deve ser 1."),

    gameplayIds: z.array(
      z.string().min(1, "Ao menos uma gameplay é obrigatória."),
    ),
  })
  .refine((data) => data.playersMax >= data.playersMin, {
    message: "O máximo de jogadores não pode ser menor que o mínimo.",
    path: ["playersMax"],
  });
