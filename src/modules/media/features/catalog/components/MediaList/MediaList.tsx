import type { CoreMediaSummaryView } from "@/modules/media/core";

import { EmptyList } from "@/shared/components";
import { MediaCard } from "@/modules/media/features/catalog/client";

type Props = {
  categoryUrl: string;
  list: CoreMediaSummaryView[];
};

export function MediaList({ categoryUrl, list }: Props) {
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
          <MediaCard key={item.id} media={item} />
        ))}
      </ul>
    </div>
  );
}
