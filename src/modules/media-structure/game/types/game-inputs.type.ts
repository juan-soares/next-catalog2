import z from "zod";
import { gameFieldsSchema } from "@/modules/media-structure/game/schemas";

export type GameInputs = z.infer<typeof gameFieldsSchema>;
