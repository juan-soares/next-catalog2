import type { MediaViewBase } from "@/modules/[old]/media/types";
import { FranchiseLogo } from "@/modules/franchise/components";

type Props = Pick<MediaViewBase, "franchises">;

export function MediaTabFranchises({ franchises }: Props) {
  const { main, subs } = franchises;

  if (!main) return null;

  return (
    <section>
      <h2>Franquias</h2>

      <article>
        <h3>Principal:</h3>

        <FranchiseLogo franchise={main} showTitle />
      </article>

      <div>
        <h3>Sub-Franquias:</h3>

        {subs.map((franchise) => (
          <FranchiseLogo key={franchise.id} franchise={franchise} showTitle />
        ))}
      </div>
    </section>
  );
}
