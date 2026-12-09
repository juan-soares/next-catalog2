import type {
  FranchisePopulatedDoc,
  FranchiseView,
} from "@/modules/franchise/types";

export function mapFranchiseDocToFranchiseView(
  doc: FranchisePopulatedDoc,
): FranchiseView {
  const parent: FranchiseView["parent"] = doc.parentFranchiseId
    ? {
        title: doc.parentFranchiseId.title,
        url: doc.parentFranchiseId.url,
      }
    : null;

  return {
    id: doc._id.toString(),
    slug: doc.slug,
    url: doc.url,
    title: doc.title,
    banner: {
      alt: `Banner da franquia ${doc.title}.`,
      src: doc.banner.url,
    },
    logo: {
      alt: `Logotipo da franquia ${doc.title}.`,
      src: doc.logo.url,
    },
    parent,
  };
}
