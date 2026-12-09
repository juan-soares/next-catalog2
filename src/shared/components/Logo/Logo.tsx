import Link from "next/link";
import Image from "next/image";
import logo from "../../../../public/assets/icons/logo.png";

export function Logo() {
  return (
    <Link href="/">
      <Image src={logo} alt="Logotipo." width={60} height={60} />
    </Link>
  );
}
