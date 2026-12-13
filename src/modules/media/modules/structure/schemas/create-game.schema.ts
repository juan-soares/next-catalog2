import { z } from "zod";
import { mediaBaseFieldsSchema } from "@/modules/media/schemas";

export const createGameSchema = mediaBaseFieldsSchema.extend({
  playersMin: z.number().min(1, "Ao menos 1 jogador é necessário."),
  playersMax: z.number().min(1, "Ao menos 1 jogador é necessário."),

  editionId: z.string().min(1, "A Edição é obrigatória."),
  gameplayIds: z.array(z.string().min(1, "Um Gameplay é obrigatório.")),
  modeIds: z.array(z.string().min(1, "Um Modo é obrigatório.")),
});
