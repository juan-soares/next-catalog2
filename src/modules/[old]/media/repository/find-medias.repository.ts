"use server";

import { mediasViewMock } from "../mocks";

import { connectToMongoDB } from "@/shared/libs/mongoose";
import { FindMediaDocProps, MediaView } from "@/modules/[old]/media/types";

export async function findMedias({
  fields = {},
}: FindMediaDocProps): Promise<MediaView[]> {
  await connectToMongoDB();

  //const medias = await MediaModel.find(fields).lean();

  const medias = mediasViewMock.filter((media) => {
    if (fields?.id) return media.id === fields.id;
    if (fields?.slug) return media.slug === fields.slug;
    if (fields?.category) return media.categoryCode === fields.category;

    return false;
  });

  return medias;
}
