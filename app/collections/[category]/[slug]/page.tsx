import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductByCategoryAndSlug, getProductsByCategory, CATEGORY_LABELS, type Category } from "@/lib/products";
import ProductDetailClient from "./ProductDetailClient";

const VALID_CATEGORIES = [
  "bangles",
  "rings",
  "earrings",
  "necklaces",
  "marriage-sets",
  "party-sets",
  "occasion-sets",
] as const;

type Props = { params: Promise<{ category: string; slug: string }> };

export async function generateStaticParams() {
  const params: { category: string; slug: string }[] = [];
  for (const cat of VALID_CATEGORIES) {
    const products = getProductsByCategory(cat as Category);
    for (const p of products) {
      params.push({ category: cat, slug: p.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  if (!VALID_CATEGORIES.includes(category as typeof VALID_CATEGORIES[number])) {
    return { title: "Not Found" };
  }
  const product = getProductByCategoryAndSlug(category as Category, slug);
  if (!product) return { title: "Not Found" };
  return {
    title: `${product.name} | ${CATEGORY_LABELS[category as Category]} | AlJaleel Jewellers`,
    description: product.shortDescription,
  };
}

export default async function ProductPage({ params }: Props) {
  const { category, slug } = await params;
  if (!VALID_CATEGORIES.includes(category as typeof VALID_CATEGORIES[number])) {
    notFound();
  }
  const product = getProductByCategoryAndSlug(category as Category, slug);
  if (!product) notFound();

  const related = getProductsByCategory(category as Category).filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <ProductDetailClient
      product={product}
      category={category as Category}
      categoryLabel={CATEGORY_LABELS[category as Category]}
      relatedProducts={related}
    />
  );
}
