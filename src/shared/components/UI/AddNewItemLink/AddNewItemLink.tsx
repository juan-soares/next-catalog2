import Link from "next/link";
import { PlusCircleIcon } from "lucide-react";

type Props = {
  baseUrl: string;
};

export function AddNewItemLink({ baseUrl }: Props) {
  return (
    <Link href={`${baseUrl}/adicionar`}>
      <PlusCircleIcon />
      Adicionar
    </Link>
  );
}
