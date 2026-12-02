import Image from "next/image";
import Link from "next/link";
import type { MediaViewFranchise } from "@/modules/media/types";

type Props = {
  showTitle?: boolean;
  franchise: MediaViewFranchise;
};

export function FranchiseLogo({ showTitle = false, franchise }: Props) {
  return (
    <Link href={franchise.url}>
      <Image
        src={franchise.logo.src}
        alt={franchise.logo.alt}
        width={60}
        height={60}
      />

      {showTitle && <strong>{franchise.title}</strong>}
    </Link>
  );
}
