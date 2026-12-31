import {
  MediaSearch,
  MediaSort,
} from "@/modules/media/features/catalog/client";

type Props = {
  sort: string;
  title: string;
};

export function MediaCatalogHeader({ sort, title }: Props) {
  return (
    <header>
      <h1>{title}</h1>

      <form method="GET">
        <MediaSearch />
        <MediaSort sort={sort} />
      </form>
    </header>
  );
}
