import type { MediaListItemView } from "@/modules/media";

import { EmptyList } from "@/shared/components";
import { MediaCard } from "@/modules/media/client";

type Props = {
  list: MediaListItemView[];
  categoryUrl: string;
};

export function MediaList({ list, categoryUrl }: Props) {
  if (list.length === 0) {
    return (
      <div>
        <EmptyList baseUrl={categoryUrl} />
      </div>
    );
  }

  return (
    <div>
      <ul>
        {list.map((item) => (
          <MediaCard key={item.id} {...item} />
        ))}
      </ul>
    </div>
  );
}
