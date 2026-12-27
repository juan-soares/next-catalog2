import "server-only";

import type { FindMediaDoc, MediaDoc } from "@/modules/media/types";

export async function listMediaDocs({
  filters = {},
}: FindMediaDoc): Promise<MediaDoc[]> {
  return [];
}
