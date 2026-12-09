import z from "zod";
import { createMediaImageInput } from "@/modules/[old]/media-image/schemas";

export type CreateMediaImageInput = z.infer<typeof createMediaImageInput>;
