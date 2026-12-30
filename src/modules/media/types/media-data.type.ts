import { z } from "zod";
import { mediaSchema } from "@/modules/media";

export type MediaData = z.output<typeof mediaSchema>;
