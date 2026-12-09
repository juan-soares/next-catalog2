import {
  FranchiseHeader,
  RelatedMedias,
  SubfranchiseList,
} from "@/modules/franchise/components";
import {
  getFranchiseBySlug,
  getFranchiseChildren,
} from "@/modules/franchise/services";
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

  const franchise = response.data;

  const response2 = await getFranchiseChildren(franchise.id);

  if (!response2.ok) {
    redirect("/error");
  }

  const children = response2.data;

  return (
    <div>
      <FranchiseHeader {...franchise} />
      <SubfranchiseList subfranchises={children} />
      <RelatedMedias />
    </div>
  );
}
