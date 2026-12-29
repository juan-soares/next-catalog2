import "server-only";

import type { TabKey } from "@/modules/media/features/tabs/types";
import { TABS_KEY_LIST_CONFIG } from "@/modules/media/features/tabs/configs";

export async function getCurrentTabByParam(
  param: string | undefined,
): Promise<TabKey> {
  return TABS_KEY_LIST_CONFIG.find((key) => key === param) ?? "info";
}
