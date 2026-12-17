import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ media: string }>;
  searchParams: Promise<{ tab?: string }>;
};

export default async function MediaPage({ params, searchParams }: Props) {
  const [{ media: mediaSlug }, { tab }] = await Promise.all([
    params,
    searchParams,
  ]);

  return <></>;
}
