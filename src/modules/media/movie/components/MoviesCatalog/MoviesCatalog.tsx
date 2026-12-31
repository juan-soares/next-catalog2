import type { CategoryConfig } from "@/modules/category";

import { redirect } from "next/navigation";
import { MediaList } from "@/modules/media/features/catalog/components";
import { getMoviesSummaryViewByCategory } from "@/modules/media/movie/server";

type Props = {
  category: CategoryConfig;
};

export async function MoviesCatalog({ category }: Props) {
  const movies = await getMoviesSummaryViewByCategory(category.key);

  if (!movies.ok) {
    redirect("/error");
  }

  return (
    <div>
      <MediaList categoryUrl={category.url} list={movies.data} />
    </div>
  );
}
