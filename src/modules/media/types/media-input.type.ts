import { z } from "zod";
import { mediaInputSchema } from "@/modules/media/schemas";

export type MediaInput = z.infer<typeof mediaInputSchema>;
