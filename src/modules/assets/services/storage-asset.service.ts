import "server-only";

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { AssetData } from "@/modules/assets/types";
import type { ServiceResponse } from "@/shared/types";
import { getExtensionFromMime } from "@/modules/assets/services";

type Props = {
  file: File;
  identifier: "medias" | "franchises";
  parentSlug: string;
  fileName: string;
};

export async function storageAsset({
  file,
  identifier,
  parentSlug,
  fileName,
}: Props): Promise<ServiceResponse<AssetData>> {
  if (!file || file.size === 0) {
    return {
      ok: false,
      message: "O arquivo enviado é inválido.",
    };
  }

  const extension = getExtensionFromMime(file.type);
  const fullFileName = `${fileName}.${extension}`;

  const filePath = path.join(
    process.cwd(),
    "public",
    "assets",
    identifier,
    parentSlug,
    fullFileName,
  );

  const publicUrl = `/assets/${identifier}/${parentSlug}/${fullFileName}`;

  await mkdir(path.dirname(filePath), { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(filePath, buffer);

  return {
    ok: true,
    data: {
      fileName,
      size: file.size,
      url: publicUrl,
      mimeType: file.type,
    },
  };
}
