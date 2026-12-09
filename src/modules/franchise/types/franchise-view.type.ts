import type { AssetImageView } from "@/modules/assets/types";

export type FranchiseView = {
  id: string;
  slug: string;
  url: string;
  title: string;
  banner: AssetImageView;
  logo: AssetImageView;
  parent: Pick<FranchiseView, "title" | "url"> | null;
};
