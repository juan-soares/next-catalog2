import type { FranchiseView } from "@/modules/franchise/types";
import { FranchiseCard } from "@/modules/franchise/components";

type Props = {
  franchises: FranchiseView[];
};

export function FranchiseList({ franchises }: Props) {
  if (!franchises.length) {
    return (
      <div>
        <p>Sem itens na lista.</p>
      </div>
    );
  }

  return (
    <ul>
      {franchises.map((franchise) => (
        <li key={franchise.id}>
          <FranchiseCard {...franchise} showTitle />
        </li>
      ))}
    </ul>
  );
}
