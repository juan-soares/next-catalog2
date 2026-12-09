import "server-only";

import { rm } from "node:fs/promises";
import path from "node:path";
import type { ServiceResponse } from "@/shared/types";

type Props = {
  identifier: "medias" | "franchises";
  parentSlug: string;
};

export async function deleteAssetDirectory({
  identifier,
  parentSlug,
}: Props): Promise<ServiceResponse<null>> {
  const directoryPath = path.join(
    process.cwd(),
    "public",
    "assets",
    identifier,
    parentSlug,
  );

  await rm(directoryPath, {
    recursive: true,
    force: true,
  });

  return {
    ok: true,
    data: null,
  };
}
