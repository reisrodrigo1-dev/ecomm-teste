import { SEO } from "@/components/SEO/seo";
import { AtualizacaoPage } from "@/components/pages/atualizacao-page";
import { ContestPage } from "@/components/pages/contest-page";
import { OabPage } from "@/components/pages/oab-page";
import { Oab2Page } from "@/components/pages/oab2-page";
import { PosPage } from "@/components/pages/pos-page";
import { CategoryUrlKey, FrontendType, categories } from "@/constants/products-data";
import { getSingleProductBySlug } from "@/services/service-products";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactElement, ReactNode } from "react";

interface IProductLayout {
	children: ReactNode;
	product: ReactNode;
	params: Promise<{ categoryName: string; urlkey: string }>;
}

export default async function Layout({ children, params }: IProductLayout) {
	let content: ReactElement | null;
	const { categoryName, urlkey } = await params;

	const products = await getSingleProductBySlug(urlkey);
	if (!products) return notFound()

	switch (categoryName) {
		case categories.OAB.urlKey:
			content = <OabPage product={products} />;
			break;
		case categories.OAB2.urlKey:
			content = <Oab2Page product={products} />;
			break;
		case categories.CONCURSOS.urlKey:
			content = <ContestPage product={products} />;
			break;
		case categories.POS.urlKey:
			content = <PosPage product={products} />;
			break;
		case categories.PRATICA.urlKey:
			content = <AtualizacaoPage product={products} />;
			break;
		default:
			content = null;
	}

	return <div className="w-full">
		<SEO description={products.MetaDescription} title={products.MetaTitle} />

		{content}
	</div>;
}
