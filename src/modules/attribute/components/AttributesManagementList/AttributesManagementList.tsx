import Link from "next/link";
import { Pencil, Trash2Icon } from "lucide-react";
import type { AttributeView } from "@/modules/attribute/types";

type Props = {
  records: AttributeView[];
};

export function AttributesManagementList({ records }: Props) {
  if (!records.length) {
    return (
      <div>
        <p>Sem registros.</p>
      </div>
    );
  }

  return (
    <div>
      <ul>
        {records.map(({ id, label, description }) => (
          <li key={id}>
            <div>
              <strong>{label}</strong>
              <p>{description}</p>
            </div>

            <div>
              <Link href={`/atributos/editar/${id}`}>
                <Pencil />
              </Link>

              <button>
                <Trash2Icon />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
