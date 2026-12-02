import type { MediaViewBase } from "@/modules/media/types";
import { MediaCard } from "@/modules/media/components";

type Props = {
  medias: MediaViewBase[];
};

export function MediaList({ medias }: Props) {
  if (!medias || medias.length === 0) {
    return (
      <div>
        <p>Sem itens na lista.</p>
      </div>
    );
  }

  return (
    <div>
      <ul>
        {medias.map((media) => (
          <li key={media.id}>
            <MediaCard {...media.info} url={media.url} />
          </li>
        ))}
      </ul>
    </div>
  );
}
