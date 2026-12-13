import { notFound } from "next/navigation";
import { getMediaViewBySlug } from "@/modules/media/services";

type Props = {
  params: Promise<{ slug: string; "media-slug": string }>;
};

export default async function MediaPage({ params }: Props) {
  const { "media-slug": slug } = await params;

  const response = await getMediaViewBySlug(slug);

  if (!response.ok) {
    notFound();
  }

  const media = response.data;

  return (
    <div>
      <h1>{media.title}</h1>
    </div>
  );
}
