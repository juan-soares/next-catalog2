import type { AssetDoc } from "@/modules/assets/types";
import { MediaViewGalleryItem } from "@/modules/media/types/media-view";

export function mapAssetDocToMediaGalleryItem(
  assetDoc: AssetDoc,
): MediaViewGalleryItem {
  return {
    id: assetDoc._id.toString(),
    src: assetDoc.url,
    alt: assetDoc.fileName,
  };
}
