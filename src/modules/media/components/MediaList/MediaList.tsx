import type { MediaBaseView } from "@/modules/media-base/types";

import { MediaCard } from "@/modules/media/components";

type Props = {
  list: MediaBaseView[];
};

export function MediaList({ list }: Props) {
  return (
    <div>
      {list.length === 0 ? (
        <p>Sem resultados.</p>
      ) : (
        <ul>
          {list.map((media) => (
            <MediaCard key={media.id} {...media} />
          ))}
        </ul>
      )}
    </div>
  );
}
