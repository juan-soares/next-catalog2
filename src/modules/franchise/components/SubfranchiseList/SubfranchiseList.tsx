import type { FranchiseView } from "@/modules/franchise/types";
import { FranchiseCard } from "@/modules/franchise/components";

type Props = {
  subfranchises: FranchiseView[];
};

export function SubfranchiseList({ subfranchises }: Props) {
  return (
    <section>
      <h2>Subfranquias</h2>
      <span>{subfranchises.length} resultados</span>

      <div>
        {!subfranchises.length ? (
          <p>Sem resultados.</p>
        ) : (
          <ul>
            {subfranchises.map((sub) => (
              <FranchiseCard key={sub.id} {...sub} showTitle />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
