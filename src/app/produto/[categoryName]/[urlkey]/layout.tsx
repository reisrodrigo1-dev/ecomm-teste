import { SEO } from "@/components/SEO/seo";
import { AtualizacaoPage } from "@/components/pages/atualizacao-page";
import { ContestPage } from "@/components/pages/contest-page";
import { OabPage } from "@/components/pages/oab-page";
import { Oab2Page } from "@/components/pages/oab2-page";
import { PosPage } from "@/components/pages/pos-page";
import { ProductPage } from "@/components/product/page/product-page";
import { ProductTree } from "@/components/product/tree/product-tree";
import { Button } from "@/components/ui/button";
import { CategoryNames, categories } from "@/constants/products-data";
import { getSingleProductBySlug } from "@/services/service-products";
import { notFound } from "next/navigation";
import type { ReactElement, ReactNode } from "react";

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
