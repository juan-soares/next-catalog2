import Link from "next/link";

type Props = {
  baseUrl: string;
};

export function EmptyList({ baseUrl }: Props) {
  return (
    <p>
      Sem itens na lista. <Link href={`${baseUrl}/adicionar`}>Adicionar?</Link>
    </p>
  );
}
