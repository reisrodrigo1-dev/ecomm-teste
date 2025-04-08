import { SEO } from "@/components/SEO/seo";
import { ProductPage } from "@/components/product/page/product-page";
import { getSingleProductBySlug } from "@/services/service-products";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

interface IProductLayout {
	children: ReactNode;
	product: ReactNode;
	params: Promise<{ categoryName: string; urlkey: string }>;
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ categoryName: string; urlkey: string }>;
}): Promise<Metadata> {
	const { urlkey } = await params;

	const product = await getSingleProductBySlug(urlkey);

	return {
		title: product.MetaTitle,
		description: product.MetaDescription,
	};
}

export default async function Layout({ params }: IProductLayout) {
	const { urlkey } = await params;

	const product = await getSingleProductBySlug(urlkey);
	if (!product) return notFound();

	return (
		<div className="w-full">
			<ProductPage product={product} />
		</div>
	);
}
