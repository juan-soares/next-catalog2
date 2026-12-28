import { z } from "zod";

import { createMediaSchema } from "@/modules/media-old/schemas";

export type CreateMediaInput = z.infer<typeof createMediaSchema>;
