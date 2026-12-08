import type { FranchiseDoc, FranchiseView } from "@/modules/franchise/types";

export function mapFranchiseDocToFranchiseView(
  doc: FranchiseDoc,
): FranchiseView {
  return {
    id: doc._id.toString(),
    slug: doc.slug,
    url: doc.url,
    title: doc.title,
    logo: {
      alt: `Logotipo da franquia ${doc.title}.`,
      src: doc.logo.url,
    },
  };
}
