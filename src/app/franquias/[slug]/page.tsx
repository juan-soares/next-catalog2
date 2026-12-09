import { deleteFranchiseAction } from "@/modules/franchise/actions";
import { FranchiseCard } from "@/modules/franchise/components";
import {
  getFranchiseBySlug,
  getFranchiseChildren,
} from "@/modules/franchise/services";
import { FormDeleteBtn, FormEditBtn } from "@/shared/components";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function FranchisePage({ params }: Props) {
  const { slug } = await params;

  const response = await getFranchiseBySlug(slug);

  if (!response.ok) {
    notFound();
  }

  const { id, logo, banner, title, parent } = response.data;

  const response2 = await getFranchiseChildren(id);

  if (!response2.ok) {
    redirect("/error");
  }

  const children = response2.data;

  return (
    <div>
      <header>
        <Image src={banner.src} alt={banner.alt} width={100} height={100} />

        <div>
          <Image alt={logo.alt} src={logo.src} width={60} height={60} />

          <div>
            <div>
              <h1>{title}</h1>

              <div>
                <FormEditBtn url="/franquias" id={id} />
                <FormDeleteBtn id={id} deleteAction={deleteFranchiseAction} />
              </div>
            </div>

            {parent ? (
              <p>
                Subfranquia de <Link href={parent.url}>{parent.title}</Link>
              </p>
            ) : (
              <p>Franquia principal</p>
            )}
          </div>
        </div>
      </header>

      <main>
        <header>
          <h2>Subfranquias</h2>
          <span>{children.length} resultados</span>
        </header>

        <div>
          {!children.length && <p>Sem resultados.</p>}

          <ul>
            {children.map((child) => (
              <FranchiseCard key={child.id} {...child} showTitle />
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
