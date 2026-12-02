import Image from "next/image";
import Link from "next/link";
import type { MediaViewBase } from "@/modules/media/types";

type Props = Pick<MediaViewBase, "franchises">;

export function MediaTabFranchises({ franchises }: Props) {
  const { main, subs } = franchises;

  if (!main) return null;

  return (
    <section>
      <h2>Franquias</h2>

      {main && (
        <article>
          <h3>Principal:</h3>

          <article>
            <Link href={main.url}>
              <Image
                src={main.logo.src}
                alt={main.logo.alt}
                width={60}
                height={60}
              />
            </Link>
          </article>
        </article>
      )}

      <div>
        <h3>Sub-Franquias:</h3>

        {franchises.subs.map((franchise) => (
          <article key={franchise.id}>
            <Link href={franchise.url}>
              <Image
                src={franchise.logo.src}
                alt={franchise.logo.alt}
                width={60}
                height={60}
              />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
