import z from "zod";
import { createMediaImageInput } from "@/modules/media-image/schemas";

export type CreateMediaImageInput = z.infer<typeof createMediaImageInput>;
