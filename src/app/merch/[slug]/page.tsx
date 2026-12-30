import { notFound } from "next/navigation";
import { findMerchProduct, merchItems } from "@/features/merch/merch-catalog";
import { MerchProductDetail } from "@/features/merch/components/MerchProductDetail";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return merchItems.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const product = findMerchProduct((await params).slug);
  return { title: product?.name ?? "Product not found" };
}

export default async function Page({ params }: Props) {
  const product = findMerchProduct((await params).slug);
  if (!product) notFound();
  return <MerchProductDetail product={product} />;
}
