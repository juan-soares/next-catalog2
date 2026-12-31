import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function MediaCatalogMain({ children }: Props) {
  return <main>{children}</main>;
}
