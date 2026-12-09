import Link from "next/link";
import { PencilIcon } from "lucide-react";

type Props = {
  url: string;
  id: string;
};

export function FormEditBtn({ url, id }: Props) {
  return (
    <Link href={`${url}/editar/${id}`}>
      <PencilIcon />
    </Link>
  );
}
