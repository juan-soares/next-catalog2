import type { AssetVideoView } from "@/modules/assets/types";
import type { AttributeView } from "@/modules/attribute/types";
import type { FranchiseView } from "@/modules/franchise/types";
import type { MediaListItem } from "@/modules/media/types";

export type MediaBaseDetails = MediaListItem & {
  trailer: AssetVideoView | null;
  synopsis: string;

  languages: AttributeView[];
  universes: AttributeView[];
  genres: AttributeView[];
  themes: AttributeView[];
  mostRecentFranchise: FranchiseView;
};
