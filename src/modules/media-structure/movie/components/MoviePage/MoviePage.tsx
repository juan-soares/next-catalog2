import { notFound } from "next/navigation";

import { getMovieViewBySlug } from "@/modules/media-structure/movie/services";

type Props = {
  slug: string;
  currentTab?: string;
};

export async function MoviePage({ slug, currentTab = "info" }: Props) {
  const response = await getMovieViewBySlug(slug);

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
