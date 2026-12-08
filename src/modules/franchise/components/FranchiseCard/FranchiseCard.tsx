import Image from "next/image";
import Link from "next/link";
import type { FranchiseView } from "@/modules/franchise/types";

type Props = FranchiseView & {
  showTitle?: boolean;
};

export function FranchiseCard({ showTitle = false, url, logo, title }: Props) {
  return (
    <Link href={url}>
      <Image src={logo.src} alt={logo.alt} width={60} height={60} />

      {showTitle && <strong>{title}</strong>}
    </Link>
  );
}
