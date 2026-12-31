import { SlidersHorizontalIcon } from "lucide-react";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function MediaCatalogAside({ children }: Props) {
  return (
    <aside>
      <div>
        <SlidersHorizontalIcon />
        <h2>Filtros</h2>
      </div>

      <div>{children}</div>
    </aside>
  );
}
