import "server-only";

import { ServiceResponse } from "@/shared/types";
import { CategoryCode } from "@/modules/media/modules/category/types";
import type { MediaView } from "@/modules/media/types/media-view";

export async function getMediaViewByCategory(
  category: CategoryCode,
): Promise<ServiceResponse<MediaView[]>> {
  return {
    ok: true,
    data: [],
  };
}
