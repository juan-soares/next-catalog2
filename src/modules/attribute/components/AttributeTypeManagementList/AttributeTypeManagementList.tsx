import { redirect } from "next/navigation";
import Link from "next/link";
import { Pencil, Trash2Icon } from "lucide-react";
import type { AttributeTypeCode } from "@/modules/attribute/types";
import { getAttributesByType } from "@/modules/attribute/services";

type Props = {
  type: AttributeTypeCode;
};

export async function AttributeTypeManagementList({ type }: Props) {
  const response = await getAttributesByType(type);

  if (!response.ok) {
    redirect("/error");
  }

  const records = response.data;

  return (
    <div>
      {!records.length && <p>Sem registros.</p>}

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
