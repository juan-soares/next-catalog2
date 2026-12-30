import { z } from "zod";
import { mediaSchema } from "@/modules/media";

export type MediaInput = z.input<typeof mediaSchema>;
