import { FormEditBtn, FormDeleteBtn } from "@/shared/components";
import { deleteFranchiseAction } from "@/modules/franchise/actions";
import Image from "next/image";
import type { FranchiseView } from "@/modules/franchise/types";
import Link from "next/link";

type Props = Pick<FranchiseView, "banner" | "logo" | "id" | "title" | "parent">;

export function FranchiseHeader({ banner, logo, title, id, parent }: Props) {
  return (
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
  );
}
