import type { BaseMediaView } from "@/modules/media/types/view";

import { MediaCard } from "@/modules/media/components";

type Props = {
  list: BaseMediaView[];
};

export function MediaList({ list }: Props) {
  if (!list.length) {
    return (
      <div>
        <p>Sem itens na lista.</p>
      </div>
    );
  }

  return (
    <ul>
      {list.map((media) => (
        <MediaCard key={media.id} {...media} />
      ))}
    </ul>
  );
}
