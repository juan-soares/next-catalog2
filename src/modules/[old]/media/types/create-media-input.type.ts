import z from "zod";
import { createMediaSchema } from "@/modules/[old]/media/schemas";

export type CreateMediaInput = z.infer<typeof createMediaSchema>;
