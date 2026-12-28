import type { MediaListItemView } from "@/modules/media-old/types";
import { MediaCard } from "@/modules/media-old/components";
import { EmptyList } from "@/shared/components";

type Props = {
  list: MediaListItemView[];
  baseUrl: string;
};

export function MediaList({ list, baseUrl }: Props) {
  return (
    <div>
      {list.length === 0 ? (
        <EmptyList baseUrl={baseUrl} />
      ) : (
        <ul>
          {list.map((item) => (
            <MediaCard key={item.id} {...item} />
          ))}
        </ul>
      )}
    </div>
  );
}
