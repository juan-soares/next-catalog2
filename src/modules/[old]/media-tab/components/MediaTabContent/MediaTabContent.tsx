import type { MediaTabCode } from "@/modules/[old]/media-tab/types";
import type { MediaView } from "@/modules/[old]/media/types";
import {
  MediaTabGallery,
  MediaTabInfo,
  MediaTabOvas,
  MediaTabSeasons,
  MediaTabSpecials,
  MediaTabFiles,
  MediaTabContinuity,
  MediaTabFranchises,
} from "@/modules/[old]/media-tab/components";
import { MEDIA_CATEGORIES_STRUCTURE_CONSUMED_CONFIG } from "@/modules/media-category-structure/consts";
import { MEDIA_CATEGORIES_CONFIG } from "@/modules/[old]/media-category/consts";

type Props = {
  media: MediaView;
  currentTab: MediaTabCode;
  currentNumber: number | null;
};

export function MediaTabContent({ media, currentTab, currentNumber }: Props) {
  const categoryUrl = MEDIA_CATEGORIES_CONFIG[media.categoryCode].url;
  const consumedLabel =
    MEDIA_CATEGORIES_STRUCTURE_CONSUMED_CONFIG[media.categoryStructure];

  switch (currentTab) {
    case "info":
      return <MediaTabInfo media={media} />;

    case "temporadas": {
      if (media.categoryStructure !== "episodic") return null;

      return (
        <MediaTabSeasons
          categoryUrl={categoryUrl}
          seasons={media.details.collections.seasons}
          currentNumber={currentNumber}
          consumedLabel={consumedLabel}
        />
      );
    }

    case "ovas": {
      if (media.categoryStructure !== "episodic") return null;

      return (
        <MediaTabOvas
          ovas={media.details.collections.ovas}
          currentNumber={currentNumber}
          consumedLabel={consumedLabel}
        />
      );
    }

    case "especiais": {
      if (media.categoryStructure !== "episodic") return null;

      return (
        <MediaTabSpecials
          categoryUrl={categoryUrl}
          specials={media.details.collections.specials}
          currentNumber={currentNumber}
          consumedLabel={consumedLabel}
        />
      );
    }

    case "galeria":
      return <MediaTabGallery mediaId={media.id} gallery={media.gallery} />;

    case "arquivos":
      return <MediaTabFiles files={media.files} />;

    case "continuidade":
      return <MediaTabContinuity continuity={media.continuity} />;

    case "franquias":
      return <MediaTabFranchises franchises={media.franchises} />;

    default:
      return <MediaTabInfo media={media} />;
  }
}
