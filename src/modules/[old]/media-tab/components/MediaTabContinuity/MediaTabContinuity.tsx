import type { MediaView } from "@/modules/[old]/media/types";
import { MediaCard } from "@/modules/[old]/media/components";

type Props = {
  continuity: MediaView["continuity"];
};

export function MediaTabContinuity({ continuity }: Props) {
  return (
    <section>
      <h2>Continuidade</h2>

      <article>
        <h3>Anterior</h3>

        {continuity.previous && <MediaCard {...continuity.previous} />}
      </article>

      <article>
        <h3>Sequência</h3>

        {continuity.next && <MediaCard {...continuity.next} />}
      </article>
    </section>
  );
}
