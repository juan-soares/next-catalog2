import type { AssetImageView } from "@/modules/assets/types";
import type { AttributeType, AttributeView } from "@/modules/attribute/types";

export type MediaListItemView = Pick<
  MediaDetailsView,
  "id" | "url" | "title" | "releaseYear" | "cover"
>;

export type MediaDetailsView = {
  id: string;
  url: string;
  title: string;
  releaseDate: string;
  releaseYear: number;
  cover: AssetImageView;
};

export type MediaFilterView = AttributeType & {
  values: AttributeView[];
};
