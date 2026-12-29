import type { MediaListItem } from "@/modules/media/types";
import { MediaCard } from "@/modules/media/components";
import { EmptyList } from "@/shared/components";

type Props = {
  list: MediaListItem[];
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
