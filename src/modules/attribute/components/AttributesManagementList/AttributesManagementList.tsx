import Link from "next/link";
import { Pencil } from "lucide-react";
import type { AttributeView } from "@/modules/attribute/types";
import { FormDeleteBtn } from "@/shared/components";
import { deleteAttributeAction } from "@/modules/attribute/actions";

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

              <FormDeleteBtn id={id} deleteAction={deleteAttributeAction} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
