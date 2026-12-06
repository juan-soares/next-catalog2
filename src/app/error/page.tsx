import Link from "next/link";

export default function ErrorPage() {
  return (
    <main>
      <h1> Ops! Algo deu errado. </h1>

      <p>
        Não foi possível processar sua solicitação. Tente novamente mais tarde.
      </p>

      <Link href="/">Voltar para o início</Link>
    </main>
  );
}
