import type { AssetImageView } from "@/modules/assets/types";
import type { AttributeType, AttributeView } from "@/modules/attribute/types";

export type MediaListItemView = Pick<
  MediaDetailsView,
  "id" | "url" | "title" | "release" | "cover"
>;

export type MediaDetailsView = {
  id: string;
  url: string;
  title: string;
  release: {
    date: string;
    year: number;
  };
  cover: AssetImageView;
};

export type MediaFilterView = AttributeType & {
  values: AttributeView[];
};
