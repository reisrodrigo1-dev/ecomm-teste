import { SEO } from "@/components/SEO/seo";
import { ProductPage } from "@/components/product/page/product-page";
import { getSingleProductBySlug } from "@/services/service-products";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

interface IProductLayout {
	children: ReactNode;
	product: ReactNode;
	params: Promise<{ categoryName: string; urlkey: string }>;
}

export default async function Layout({ params }: IProductLayout) {
	const { urlkey } = await params;

	const product = await getSingleProductBySlug(urlkey);
	if (!product) return notFound();

	return (
		<div className="w-full">
			<SEO
				description={product.MetaDescription}
				title={product.MetaTitle}
			/>
			<ProductPage product={product} />
		</div>
	);
}
