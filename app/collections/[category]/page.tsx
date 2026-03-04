import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getProductsByCategory,
  getProductByCategoryAndSlug,
  CATEGORY_LABELS,
  CATEGORY_DESCRIPTIONS,
  type Category,
} from "@/lib/products";
import CollectionClient from "./CollectionClient";

const VALID_CATEGORIES = [
  "bangles",
  "rings",
  "earrings",
  "necklaces",
  "marriage-sets",
  "party-sets",
  "occasion-sets",
] as const;

type Props = { params: Promise<{ category: string }> };

export async function generateStaticParams() {
  return VALID_CATEGORIES.map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  if (!VALID_CATEGORIES.includes(category as typeof VALID_CATEGORIES[number])) {
    return { title: "Not Found" };
  }
  const title = CATEGORY_LABELS[category as Category];
  const description = CATEGORY_DESCRIPTIONS[category as Category];
  return {
    title: `${title} | AlJaleel Jewellers`,
    description,
  };
}

export default async function CollectionPage({ params }: Props) {
  const { category } = await params;
  if (!VALID_CATEGORIES.includes(category as typeof VALID_CATEGORIES[number])) {
    notFound();
  }
  const products = getProductsByCategory(category as Category);
  const title = CATEGORY_LABELS[category as Category];
  const description = CATEGORY_DESCRIPTIONS[category as Category];

  return (
    <CollectionClient
      category={category as Category}
      title={title}
      description={description}
      products={products}
    />
  );
}
