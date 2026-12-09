"use server";
import { mediasViewMock } from "../mocks";

import { connectToMongoDB } from "@/shared/libs/mongoose";
import type { FindMediaDocProps, MediaView } from "@/modules/[old]/media/types";

export async function findMedia({
  fields,
}: FindMediaDocProps): Promise<MediaView | null> {
  await connectToMongoDB();

  const media = mediasViewMock.find((media) => {
    if (fields?.id) return media.id === fields.id;
    if (fields?.slug) return media.slug === fields.slug;

    return false;
  });

  return media ?? null;
}
