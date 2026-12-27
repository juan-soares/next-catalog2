import { Logo } from "@/shared/components/Logo";
import { CategoriesNavbar } from "@/modules/category/components";

export function Header() {
  return (
    <header>
      <Logo />
      <CategoriesNavbar />
    </header>
  );
}
