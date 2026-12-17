import { notFound } from "next/navigation";

import type { Category } from "@/modules/media-category/types";

import { MediaList } from "@/modules/media/components";
import { getMoviewViewByCategory } from "@/modules/media-structure/movie/services";

type Props = {
  category: Category;
};

export async function MoviesPage({ category }: Props) {
  const response = await getMoviewViewByCategory(category.key);

  if (!response.ok) {
    notFound();
  }

  const movies = response.data;

  return (
    <div>
      <h1>{category.pluralTitle}</h1>

      <MediaList list={movies} />
    </div>
  );
}
