import type { AssetImageView, AssetVideoView } from "@/modules/assets/types";
import type { AttributeView } from "@/modules/attribute/types";
import type { FranchiseView } from "@/modules/franchise/types";
import type { CategoryCode } from "@/modules/media/modules/category/types";

export type MediaViewBase = {
  id: string;
  category: CategoryCode;
  structure: string;

  slug: string;
  url: string;

  title: string;
  translatedTitle: string;
  release: {
    year: number;
    date: string;
  };
  synopsis: string;

  cover: AssetImageView;
  trailer: AssetVideoView | null;

  attributes: {
    languages: AttributeView[];
    universes: AttributeView[];
    genres: AttributeView[];
    themes: AttributeView[];
  };

  gallery: AssetImageView[];

  franchises: {
    main: FranchiseView;
    subs: FranchiseView[];
  };
};
