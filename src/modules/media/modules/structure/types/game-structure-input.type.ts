import z from "zod";
import { createGameSchema } from "@/modules/media/modules/structure/schemas";

export type GameStructureInput = z.infer<typeof createGameSchema>;
